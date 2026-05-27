import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

function getSupabase() {
  return createClient(process.env.SUPABASE_URL || '', process.env.SUPABASE_ANON_KEY || '');
}

const BOT_USERNAMES = ['li_muchen', 'wang_xiaoyi', 'zhang_xiaochen', 'chen_siyu', 'shiquzhe'];
const BOT_REPLIES_INIT: Record<string, string> = {
  li_muchen: '行！我把钥匙先放到学校失物招领办公室（行政楼 B-101），下午去取也行。',
  wang_xiaoyi: '没关系，我就经常丢三落四。我放在三号窗口阿姨那或者你告诉我，下午给你送去。',
  zhang_xiaochen: '太棒了！我下午第一节课下课就过去北门咖啡馆找你。真的万分感谢！',
  chen_siyu: '太赞了，这下我不用再重新去配钥匙了，等下见！',
  shiquzhe: '好的同学！那我们下午放学后约个时间碰面确认细节，可以吗？',
};
function nowTime() {
  return new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const supabase = getSupabase();

  if (req.method === 'GET') {
    const { username } = req.query as { username: string };
    if (!username) return res.status(400).json({ error: 'Username is required' });

    const { data: chats, error } = await supabase.from('chats').select('*')
      .or(`user1_username.eq.${username},user2_username.eq.${username}`)
      .order('created_at', { ascending: false });
    if (error) return res.status(500).json({ error: error.message });

    const otherUsernames = new Set<string>();
    (chats || []).forEach((c: any) => {
      if (c.user1_username !== username) otherUsernames.add(c.user1_username);
      if (c.user2_username !== username) otherUsernames.add(c.user2_username);
    });

    let usersMap: Record<string, any> = {};
    if (otherUsernames.size > 0) {
      const { data: ul } = await supabase.from('users').select('username,display_name,avatar').in('username', Array.from(otherUsernames));
      (ul || []).forEach((u: any) => { usersMap[u.username] = u; });
    }

    const result = [];
    for (const chat of chats || []) {
      const otherUsername = chat.user1_username === username ? chat.user2_username : chat.user1_username;
      const other = usersMap[otherUsername] || { display_name: '未知用户', avatar: '' };
      const { data: messages } = await supabase.from('messages').select('*').eq('chat_id', chat.id).order('created_at', { ascending: true });
      result.push({
        id: chat.id, otherUsername,
        user: { name: other.display_name, avatar: other.avatar, isOnline: true },
        unreadCount: 0, lastMessageTime: chat.last_message_time || '', lastMessageText: chat.last_message_text || '',
        messages: (messages || []).map((m: any) => ({
          id: m.id, sender: m.sender_username === username ? 'me' : 'them',
          text: m.text, imageUrl: m.image_url, locationText: m.location_text,
          locationImageUrl: m.location_image_url, timestamp: m.timestamp
        }))
      });
    }
    return res.json(result);
  }

  if (req.method === 'POST') {
    const { user1_username, user2_username, lastMessageText, lastMessageTime } = req.body;
    if (!user1_username || !user2_username) return res.status(400).json({ error: 'Both participants are required' });

    const { data: existing } = await supabase.from('chats').select('*')
      .or(`and(user1_username.eq.${user1_username},user2_username.eq.${user2_username}),and(user1_username.eq.${user2_username},user2_username.eq.${user1_username})`)
      .maybeSingle();
    if (existing) return res.json({ id: existing.id });

    const chatId = `chat-${Date.now()}`;
    await supabase.from('chats').insert([{ id: chatId, user1_username, user2_username, last_message_text: lastMessageText || '', last_message_time: lastMessageTime || '刚刚' }]);

    if (lastMessageText) {
      await supabase.from('messages').insert([{ id: `msg-${Date.now()}`, chat_id: chatId, sender_username: user1_username, text: lastMessageText, timestamp: lastMessageTime || '刚刚' }]);
    }

    if (BOT_USERNAMES.includes(user2_username) && BOT_REPLIES_INIT[user2_username]) {
      const t = nowTime();
      await supabase.from('messages').insert([{ id: `msg-${Date.now() + 100}`, chat_id: chatId, sender_username: user2_username, text: BOT_REPLIES_INIT[user2_username], timestamp: t }]);
      await supabase.from('chats').update({ last_message_text: BOT_REPLIES_INIT[user2_username], last_message_time: t }).eq('id', chatId);
    }

    return res.status(201).json({ id: chatId });
  }

  res.status(405).json({ error: 'Method not allowed' });
}
