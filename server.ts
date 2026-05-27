import express, { Request, Response } from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

dotenv.config({ path: '.env.local' });

const app = express();
app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('⚠️ Warning: SUPABASE_URL or SUPABASE_ANON_KEY is not defined in environment variables.');
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

// 【问题5修复】密码哈希工具函数，使用 Node.js 内置 crypto
function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password + 'campus_curator_salt').digest('hex');
}

// ==========================================
// 1. Authentication APIs
// ==========================================

// Register
app.post('/api/auth/register', async (req: Request, res: Response) => {
  const { username, password, displayName, major, avatar } = req.body;

  if (!username || !password || !displayName || !major) {
    return res.status(400).json({ error: 'Please fill all required fields' });
  }

  try {
    // Check if user already exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('username')
      .eq('username', username)
      .maybeSingle();

    if (existingUser) {
      return res.status(400).json({ error: 'Username already exists' });
    }

    // Create user with hashed password
    const newUser = {
      username,
      password: hashPassword(password), // 【问题5修复】存哈希值
      display_name: displayName,
      major,
      avatar,
      points: 100,
      published_count: 0,
      returned_count: 0
    };

    const { data, error } = await supabase
      .from('users')
      .insert([newUser])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({
      username: data.username,
      displayName: data.display_name,
      major: data.major,
      avatar: data.avatar,
      points: data.points,
      publishedCount: data.published_count,
      returnedCount: data.returned_count
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Login
app.post('/api/auth/login', async (req: Request, res: Response) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  try {
    // 【问题5修复】用哈希后的密码匹配
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('username', username.trim())
      .eq('password', hashPassword(password))
      .maybeSingle();

    if (error) throw error;

    if (!user) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    res.json({
      username: user.username,
      displayName: user.display_name,
      major: user.major,
      avatar: user.avatar,
      points: user.points,
      publishedCount: user.published_count,
      returnedCount: user.returned_count
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// 2. Items (Lost & Found) APIs
// ==========================================

// Get All Items
app.get('/api/items', async (req: Request, res: Response) => {
  try {
    const { data: items, error } = await supabase
      .from('items')
      .select(`
        *,
        users!author_username (
          display_name,
          major,
          avatar
        )
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;

    const formattedItems = (items || []).map((item: any) => {
      const user = item.users || {};
      return {
        id: item.id,
        type: item.type,
        title: item.title,
        time: item.time,
        location: item.location,
        description: item.description,
        category: item.category,
        imageUrls: item.image_urls || [],
        contactName: item.contact_name,
        contactPhone: item.contact_phone,
        agreeDisplayContact: item.agree_display_contact,
        authorName: user.display_name || '未知用户',
        authorUsername: item.author_username, // 确保返回 authorUsername
        authorMajor: user.major || '',
        authorAvatar: user.avatar || '',
        verified: item.verified,
        points: item.points
      };
    });

    res.json(formattedItems);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Create Item
app.post('/api/items', async (req: Request, res: Response) => {
  const {
    type,
    title,
    location,
    description,
    category,
    imageUrls,
    contactName,
    contactPhone,
    agreeDisplayContact,
    authorUsername,
    points
  } = req.body;

  if (!type || !title || !location || !description || !category || !authorUsername) {
    return res.status(400).json({ error: 'Missing required item fields' });
  }

  try {
    const itemId = `item-${Date.now()}`;
    const newItem = {
      id: itemId,
      type,
      title,
      time: '刚刚',
      location,
      description,
      category,
      image_urls: imageUrls || [],
      contact_name: contactName,
      contact_phone: contactPhone,
      agree_display_contact: !!agreeDisplayContact,
      author_username: authorUsername,
      verified: true,
      points: points || 20
    };

    const { error: insertError } = await supabase
      .from('items')
      .insert([newItem]);

    if (insertError) throw insertError;

    // Increment user points and published count
    const { data: user } = await supabase
      .from('users')
      .select('published_count, points')
      .eq('username', authorUsername)
      .single();

    if (user) {
      await supabase
        .from('users')
        .update({
          published_count: (user.published_count || 0) + 1,
          points: (user.points || 0) + 10
        })
        .eq('username', authorUsername);
    }

    const { data: userDetails } = await supabase
      .from('users')
      .select('display_name, major, avatar')
      .eq('username', authorUsername)
      .single();

    res.status(201).json({
      id: itemId,
      type,
      title,
      time: '刚刚',
      location,
      description,
      category,
      imageUrls: imageUrls || [],
      contactName,
      contactPhone,
      agreeDisplayContact: !!agreeDisplayContact,
      authorName: userDetails?.display_name || '未知用户',
      authorUsername, // 【问题2修复】确保返回 authorUsername
      authorMajor: userDetails?.major || '',
      authorAvatar: userDetails?.avatar || '',
      verified: true,
      points: points || 20
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Mark as Returned (Claimed)
app.post('/api/items/:id/return', async (req: Request, res: Response) => {
  const { id: itemId } = req.params;
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({ error: 'Username is required' });
  }

  try {
    const { data: item } = await supabase
      .from('items')
      .select('*')
      .eq('id', itemId)
      .maybeSingle();

    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    await supabase.from('items').delete().eq('id', itemId);

    const { data: user } = await supabase
      .from('users')
      .select('returned_count, points')
      .eq('username', username)
      .single();

    let updatedUser = null;
    if (user) {
      const { data: updateRes } = await supabase
        .from('users')
        .update({
          returned_count: (user.returned_count || 0) + 1,
          points: (user.points || 0) + 50
        })
        .eq('username', username)
        .select()
        .single();
      updatedUser = updateRes;
    }

    res.json({
      success: true,
      message: 'Item marked as returned successfully',
      user: updatedUser ? {
        username: updatedUser.username,
        displayName: updatedUser.display_name,
        major: updatedUser.major,
        avatar: updatedUser.avatar,
        points: updatedUser.points,
        publishedCount: updatedUser.published_count,
        returnedCount: updatedUser.returned_count
      } : null
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// 3. Chats & Messages APIs
// ==========================================

// Get All Chats for a User
app.get('/api/chats', async (req: Request, res: Response) => {
  const { username } = req.query;

  if (!username) {
    return res.status(400).json({ error: 'Username is required' });
  }

  try {
    const { data: chats, error: chatsError } = await supabase
      .from('chats')
      .select('*')
      .or(`user1_username.eq.${username},user2_username.eq.${username}`)
      .order('created_at', { ascending: false });

    if (chatsError) throw chatsError;

    const otherUsernames = new Set<string>();
    (chats || []).forEach((c: any) => {
      if (c.user1_username !== username) otherUsernames.add(c.user1_username);
      if (c.user2_username !== username) otherUsernames.add(c.user2_username);
    });

    let usersMap: Record<string, any> = {};
    if (otherUsernames.size > 0) {
      const { data: usersList } = await supabase
        .from('users')
        .select('username, display_name, avatar')
        .in('username', Array.from(otherUsernames));

      (usersList || []).forEach((u: any) => {
        usersMap[u.username] = u;
      });
    }

    const formattedChats = [];
    for (const chat of chats || []) {
      const otherUsername = chat.user1_username === username ? chat.user2_username : chat.user1_username;
      const otherUser = usersMap[otherUsername] || { display_name: '未知用户', avatar: '' };

      const { data: messages, error: msgError } = await supabase
        .from('messages')
        .select('*')
        .eq('chat_id', chat.id)
        .order('created_at', { ascending: true });

      if (msgError) throw msgError;

      const formattedMessages = (messages || []).map((msg: any) => ({
        id: msg.id,
        sender: msg.sender_username === username ? 'me' : 'them',
        text: msg.text,
        imageUrl: msg.image_url,
        locationText: msg.location_text,
        locationImageUrl: msg.location_image_url,
        timestamp: msg.timestamp
      }));

      formattedChats.push({
        id: chat.id,
        otherUsername, // 【问题4修复】暴露 otherUsername 给前端做 bot 判断
        user: {
          name: otherUser.display_name,
          avatar: otherUser.avatar,
          isOnline: true
        },
        unreadCount: 0,
        lastMessageTime: chat.last_message_time || '',
        lastMessageText: chat.last_message_text || '',
        messages: formattedMessages
      });
    }

    res.json(formattedChats);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Create/Initiate Chat
app.post('/api/chats', async (req: Request, res: Response) => {
  const { user1_username, user2_username, lastMessageText, lastMessageTime } = req.body;

  if (!user1_username || !user2_username) {
    return res.status(400).json({ error: 'Both participants are required' });
  }

  try {
    const { data: existingChat } = await supabase
      .from('chats')
      .select('*')
      .or(`and(user1_username.eq.${user1_username},user2_username.eq.${user2_username}),and(user1_username.eq.${user2_username},user2_username.eq.${user1_username})`)
      .maybeSingle();

    if (existingChat) {
      return res.json({ id: existingChat.id });
    }

    const chatId = `chat-${Date.now()}`;
    const newChat = {
      id: chatId,
      user1_username,
      user2_username,
      last_message_text: lastMessageText || '',
      last_message_time: lastMessageTime || '刚刚'
    };

    const { error } = await supabase.from('chats').insert([newChat]);
    if (error) throw error;

    if (lastMessageText) {
      const messageId = `msg-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      await supabase.from('messages').insert([{
        id: messageId,
        chat_id: chatId,
        sender_username: user1_username,
        text: lastMessageText,
        timestamp: lastMessageTime || '刚刚'
      }]);
    }

    // Bot reply
    const mockReplies: Record<string, string> = {
      'li_muchen': '行！我把钥匙先放到学校失物招领办公室（行政楼 B-101），下午去取也行。',
      'wang_xiaoyi': '没关系，我就经常丢三落四。我放在三号窗口阿姨那或者你告诉我，下午给你送去。',
      'zhang_xiaochen': '太棒了！我下午第一节课下课就过去北门咖啡馆找你。真的万分感谢！',
      'chen_siyu': '太赞了，这下我不用再重新去配钥匙了，等下见！',
      'shiquzhe': '好的同学！那我们下午放学后约个时间碰面确认细节，可以吗？'
    };

    if (user2_username in mockReplies) {
      const botReplyText = mockReplies[user2_username];
      const botMessageId = `msg-${Date.now() + 100}-${Math.floor(Math.random() * 1000)}`;
      const botTimestamp = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });

      await supabase.from('messages').insert([{
        id: botMessageId,
        chat_id: chatId,
        sender_username: user2_username,
        text: botReplyText,
        timestamp: botTimestamp
      }]);

      await supabase
        .from('chats')
        .update({ last_message_text: botReplyText, last_message_time: botTimestamp })
        .eq('id', chatId);
    }

    res.status(201).json({ id: chatId });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Send message
app.post('/api/chats/:chatId/messages', async (req: Request, res: Response) => {
  const { chatId } = req.params;
  const { senderUsername, text, imageUrl, locationText, locationImageUrl, timestamp } = req.body;

  if (!senderUsername) {
    return res.status(400).json({ error: 'Sender username is required' });
  }

  try {
    const messageId = `msg-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const newMessage = {
      id: messageId,
      chat_id: chatId,
      sender_username: senderUsername,
      text,
      image_url: imageUrl,
      location_text: locationText,
      location_image_url: locationImageUrl,
      timestamp
    };

    const { error: msgError } = await supabase.from('messages').insert([newMessage]);
    if (msgError) throw msgError;

    await supabase
      .from('chats')
      .update({
        last_message_text: text || '发送了媒体消息',
        last_message_time: timestamp
      })
      .eq('id', chatId);

    const { data: chat } = await supabase
      .from('chats')
      .select('*')
      .eq('id', chatId)
      .single();

    const recipientUsername = chat.user1_username === senderUsername ? chat.user2_username : chat.user1_username;

    const mockReplies: Record<string, string> = {
      'li_muchen': '好的！我下午就去那边拿，非常感谢你！',
      'wang_xiaoyi': '真的太感谢了，我这就过去！',
      'zhang_xiaochen': '太好了，我马上到！',
      'chen_siyu': '好嘞，稍等我一下！',
      'shiquzhe': '收到！我们确认好时间地点就行。'
    };

    if (recipientUsername in mockReplies) {
      const botReplyText = mockReplies[recipientUsername];
      const botMessageId = `msg-${Date.now() + 100}-${Math.floor(Math.random() * 1000)}`;
      const botTimestamp = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });

      await supabase.from('messages').insert([{
        id: botMessageId,
        chat_id: chatId,
        sender_username: recipientUsername,
        text: botReplyText,
        timestamp: botTimestamp
      }]);

      await supabase
        .from('chats')
        .update({ last_message_text: botReplyText, last_message_time: botTimestamp })
        .eq('id', chatId);
    }

    res.status(201).json({ success: true, messageId, isBot: recipientUsername in mockReplies });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// 4. Leaderboard APIs
// ==========================================

app.get('/api/leaderboard', async (req: Request, res: Response) => {
  try {
    const { data: users, error } = await supabase
      .from('users')
      .select('username, display_name, avatar, returned_count, points')
      .order('points', { ascending: false });

    if (error) throw error;

    const leaders = (users || []).map((user: any, index: number) => ({
      rank: index + 1,
      name: user.display_name,
      username: user.username,
      avatar: user.avatar,
      returnCount: user.returned_count || 0,
      points: user.points || 0
    }));

    res.json(leaders);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// 5. Gratitude Wall APIs
// ==========================================

app.get('/api/gratitude', async (req: Request, res: Response) => {
  const { username } = req.query;

  try {
    const { data: letters, error } = await supabase
      .from('gratitude_letters')
      .select(`
        *,
        users!author_username (
          display_name,
          avatar
        )
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;

    let likedLetterIds = new Set<string>();
    if (username) {
      const { data: userLikes } = await supabase
        .from('gratitude_likes')
        .select('letter_id')
        .eq('user_username', username);

      (userLikes || []).forEach((like: any) => {
        likedLetterIds.add(like.letter_id);
      });
    }

    const formattedLetters = (letters || []).map((letItem: any) => {
      const author = letItem.users || {};
      return {
        id: letItem.id,
        authorName: author.display_name || '未知用户',
        authorAvatar: author.avatar || '',
        time: letItem.time,
        content: letItem.content,
        likes: letItem.likes || 0,
        commentsCount: letItem.comments_count || 0,
        likedByMe: likedLetterIds.has(letItem.id)
      };
    });

    res.json(formattedLetters);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Like Letter
app.post('/api/gratitude/:id/like', async (req: Request, res: Response) => {
  const { id: letterId } = req.params;
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({ error: 'Username is required to like a letter' });
  }

  try {
    const { error: likeError } = await supabase
      .from('gratitude_likes')
      .insert([{ letter_id: letterId, user_username: username }]);

    if (likeError && likeError.code !== '23505') {
      throw likeError;
    }

    if (!likeError) {
      const { data: letter } = await supabase
        .from('gratitude_letters')
        .select('likes')
        .eq('id', letterId)
        .single();

      if (letter) {
        await supabase
          .from('gratitude_letters')
          .update({ likes: (letter.likes || 0) + 1 })
          .eq('id', letterId);
      }
    }

    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Unlike Letter
app.post('/api/gratitude/:id/unlike', async (req: Request, res: Response) => {
  const { id: letterId } = req.params;
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({ error: 'Username is required to unlike a letter' });
  }

  try {
    const { data, error: deleteError } = await supabase
      .from('gratitude_likes')
      .delete()
      .eq('letter_id', letterId)
      .eq('user_username', username)
      .select();

    if (deleteError) throw deleteError;

    if (data && data.length > 0) {
      const { data: letter } = await supabase
        .from('gratitude_letters')
        .select('likes')
        .eq('id', letterId)
        .single();

      if (letter) {
        await supabase
          .from('gratitude_letters')
          .update({ likes: Math.max(0, (letter.likes || 0) - 1) })
          .eq('id', letterId);
      }
    }

    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// 6. Fun Stories APIs
// ==========================================

app.get('/api/stories', async (req: Request, res: Response) => {
  try {
    const { data: stories, error } = await supabase
      .from('fun_stories')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) throw error;

    const formattedStories = (stories || []).map((story: any) => ({
      id: story.id,
      type: story.type,
      title: story.title,
      description: story.description,
      tag: story.tag || undefined,
      imageUrl: story.image_url || undefined,
      clickCount: story.click_count || 0
    }));

    res.json(formattedStories);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/stories/:id/click', async (req: Request, res: Response) => {
  const { id: storyId } = req.params;

  try {
    const { data: story } = await supabase
      .from('fun_stories')
      .select('click_count')
      .eq('id', storyId)
      .single();

    if (story) {
      await supabase
        .from('fun_stories')
        .update({ click_count: (story.click_count || 0) + 1 })
        .eq('id', storyId);
    }

    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// ==========================================
// Static Files & Fallback
// ==========================================

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req: Request, res: Response) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
} else {
  app.get('/', (req: Request, res: Response) => {
    res.send('Campus Curator Backend API is running...');
  });
}

app.use((err: any, req: Request, res: Response, next: express.NextFunction) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Campus Curator server is running on port ${PORT}`);
});
