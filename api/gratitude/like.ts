import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getSupabase } from '../../_lib';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const supabase = getSupabase();
  const { id: letterId } = req.query as { id: string };
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: 'Username is required' });

  const { error } = await supabase
    .from('gratitude_likes')
    .insert([{ letter_id: letterId, user_username: username }]);

  // 23505 = unique constraint (already liked), treat as success
  if (error && error.code !== '23505') return res.status(500).json({ error: error.message });

  if (!error) {
    const { data: letter } = await supabase.from('gratitude_letters').select('likes').eq('id', letterId).single();
    if (letter) {
      await supabase.from('gratitude_letters').update({ likes: (letter.likes || 0) + 1 }).eq('id', letterId);
    }
  }

  res.json({ success: true });
}
