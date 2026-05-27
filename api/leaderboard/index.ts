import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

function getSupabase() {
  return createClient(process.env.SUPABASE_URL || '', process.env.SUPABASE_ANON_KEY || '');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const supabase = getSupabase();
  const { data: users, error } = await supabase.from('users')
    .select('username,display_name,avatar,returned_count,points')
    .order('points', { ascending: false });

  if (error) return res.status(500).json({ error: error.message });
  res.json((users || []).map((u: any, i: number) => ({
    rank: i + 1, name: u.display_name, username: u.username,
    avatar: u.avatar, returnCount: u.returned_count || 0, points: u.points || 0
  })));
}
