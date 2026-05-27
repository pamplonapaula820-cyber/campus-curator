import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getSupabase } from '../../_lib';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const supabase = getSupabase();
  const { id: letterId } = req.query as { id: string };
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: 'Username is required' });

  const { data, error } = await supabase
    .from('gratitude_likes')
    .delete()
    .eq('letter_id', letterId)
    .eq('user_username', username)
    .select();

  if (error) return res.status(500).json({ error: error.message });

  if (data && data.length > 0) {
    const { data: letter } = await supabase.from('gratitude_letters').select('likes').eq('id', letterId).single();
    if (letter) {
      await supabase.from('gratitude_letters').update({ likes: Math.max(0, (letter.likes || 0) - 1) }).eq('id', letterId);
    }
  }

  res.json({ success: true });
}
