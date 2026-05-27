import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

function getSupabase() {
  return createClient(process.env.SUPABASE_URL || '', process.env.SUPABASE_ANON_KEY || '');
}

const BOT_USERNAMES = ['li_muchen', 'wang_xiaoyi', 'zhang_xiaochen', 'chen_siyu', 'shiquzhe'];
const BOT_REPLIES_MSG: Record<string, string> = {
  li_muchen: '好的！我下午就去那边拿，非常感谢你！',
  wang_xiaoyi: '真的太感谢了，我这就过去！',
  zhang_xiaochen: '太好了，我马上到！',
  chen_siyu: '好嘞，稍等我一下！',
  shiquzhe: '收到！我们确认好时间地点就行。',
};
function nowTime() {
  return new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const supabase = getSupabase();
  const { chatId } = req.query as { chatId: string };
  const { senderUsername, text, imageUrl, locationText, locationImageUrl, timestamp } = req.body;
  if (!senderUsername) return res.status(400).json({ error: 'Sender username is required' });

  const messageId = `msg-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const { error: msgError } = await supabase.from('messages').insert([{
    id: messageId, chat_id: chatId, sender_username: senderUsername,
    text, image_url: imageUrl, location_text: locationText,
    location_image_url: locationImageUrl, timestamp
  }]);
  if (msgError) return res.status(500).json({ error: msgError.message });

  await supabase.from('chats').update({ last_message_text: text || '发送了媒体消息', last_message_time: timestamp }).eq('id', chatId);

  const { data: chat } = await supabase.from('chats').select('*').eq('id', chatId).single();
  const recipientUsername = chat?.user1_username === senderUsername ? chat?.user2_username : chat?.user1_username;
  const isBot = BOT_USERNAMES.includes(recipientUsername);

  if (isBot && BOT_REPLIES_MSG[recipientUsername]) {
    const t = nowTime();
    await supabase.from('messages').insert([{
      id: `msg-${Date.now() + 100}-${Math.floor(Math.random() * 1000)}`,
      chat_id: chatId, sender_username: recipientUsername, text: BOT_REPLIES_MSG[recipientUsername], timestamp: t
    }]);
    await supabase.from('chats').update({ last_message_text: BOT_REPLIES_MSG[recipientUsername], last_message_time: t }).eq('id', chatId);
  }

  res.status(201).json({ success: true, messageId, isBot });
}
