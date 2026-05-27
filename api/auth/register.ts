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
  const { username, password, displayName, major, avatar } = req.body;
  if (!username || !password || !displayName || !major)
    return res.status(400).json({ error: 'Please fill all required fields' });

  const supabase = getSupabase();
  const { data: existing } = await supabase.from('users').select('username').eq('username', username).maybeSingle();
  if (existing) return res.status(400).json({ error: 'Username already exists' });

  const { data, error } = await supabase.from('users').insert([{
    username, password: hashPassword(password),
    display_name: displayName, major, avatar,
    points: 100, published_count: 0, returned_count: 0
  }]).select().single();

  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json({
    username: data.username, displayName: data.display_name,
    major: data.major, avatar: data.avatar, points: data.points,
    publishedCount: data.published_count, returnedCount: data.returned_count
  });
}
