import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getSupabase, BOT_USERNAMES, BOT_REPLIES_MSG, nowTime } from '../../_lib';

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

  await supabase.from('chats').update({
    last_message_text: text || '发送了媒体消息',
    last_message_time: timestamp
  }).eq('id', chatId);

  const { data: chat } = await supabase.from('chats').select('*').eq('id', chatId).single();
  const recipientUsername = chat?.user1_username === senderUsername ? chat?.user2_username : chat?.user1_username;
  const isBot = BOT_USERNAMES.includes(recipientUsername);

  if (isBot && BOT_REPLIES_MSG[recipientUsername]) {
    const botReply = BOT_REPLIES_MSG[recipientUsername];
    const t = nowTime();
    await supabase.from('messages').insert([{
      id: `msg-${Date.now() + 100}-${Math.floor(Math.random() * 1000)}`,
      chat_id: chatId, sender_username: recipientUsername, text: botReply, timestamp: t
    }]);
    await supabase.from('chats').update({ last_message_text: botReply, last_message_time: t }).eq('id', chatId);
  }

  res.status(201).json({ success: true, messageId, isBot });
}
