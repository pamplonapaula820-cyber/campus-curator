import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

function getSupabase() {
  return createClient(process.env.SUPABASE_URL || '', process.env.SUPABASE_ANON_KEY || '');
}
function hashPassword(p: string) {
  return crypto.createHash('sha256').update(p + 'campus_curator_salt').digest('hex');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Username and password are required' });

  const supabase = getSupabase();
  const { data: user, error } = await supabase.from('users').select('*')
    .eq('username', username.trim()).eq('password', hashPassword(password)).maybeSingle();

  if (error) return res.status(500).json({ error: error.message });
  if (!user) return res.status(401).json({ error: 'Invalid username or password' });

  res.json({
    username: user.username, displayName: user.display_name,
    major: user.major, avatar: user.avatar, points: user.points,
    publishedCount: user.published_count, returnedCount: user.returned_count
  });
}
