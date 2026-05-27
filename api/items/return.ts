import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

function getSupabase() {
  return createClient(process.env.SUPABASE_URL || '', process.env.SUPABASE_ANON_KEY || '');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const supabase = getSupabase();
  const { id: itemId } = req.query as { id: string };
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: 'Username is required' });

  const { data: item } = await supabase.from('items').select('*').eq('id', itemId).maybeSingle();
  if (!item) return res.status(404).json({ error: 'Item not found' });

  await supabase.from('items').delete().eq('id', itemId);
  const { data: user } = await supabase.from('users').select('returned_count,points').eq('username', username).single();
  let updatedUser = null;
  if (user) {
    const { data } = await supabase.from('users').update({
      returned_count: (user.returned_count || 0) + 1,
      points: (user.points || 0) + 50
    }).eq('username', username).select().single();
    updatedUser = data;
  }

  res.json({
    success: true,
    user: updatedUser ? {
      username: updatedUser.username, displayName: updatedUser.display_name,
      major: updatedUser.major, avatar: updatedUser.avatar, points: updatedUser.points,
      publishedCount: updatedUser.published_count, returnedCount: updatedUser.returned_count
    } : null
  });
}
