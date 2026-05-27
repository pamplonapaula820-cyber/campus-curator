import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

function getSupabase() {
  return createClient(process.env.SUPABASE_URL || '', process.env.SUPABASE_ANON_KEY || '');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const supabase = getSupabase();
  const { id: storyId } = req.query as { id: string };
  const { data: story } = await supabase.from('fun_stories').select('click_count').eq('id', storyId).single();
  if (story) await supabase.from('fun_stories').update({ click_count: (story.click_count || 0) + 1 }).eq('id', storyId);
  res.json({ success: true });
}
