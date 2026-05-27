import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

function getSupabase() {
  return createClient(process.env.SUPABASE_URL || '', process.env.SUPABASE_ANON_KEY || '');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const supabase = getSupabase();
  if (req.method === 'GET') {
    const { username } = req.query as { username?: string };
    const { data: letters, error } = await supabase.from('gratitude_letters')
      .select('*, users!author_username(display_name, avatar)')
      .order('created_at', { ascending: false });
    if (error) return res.status(500).json({ error: error.message });

    let likedIds = new Set<string>();
    if (username) {
      const { data: likes } = await supabase.from('gratitude_likes').select('letter_id').eq('user_username', username);
      (likes || []).forEach((l: any) => likedIds.add(l.letter_id));
    }

    return res.json((letters || []).map((l: any) => ({
      id: l.id, authorName: l.users?.display_name || '未知用户', authorAvatar: l.users?.avatar || '',
      time: l.time, content: l.content, likes: l.likes || 0,
      commentsCount: l.comments_count || 0, likedByMe: likedIds.has(l.id),
    })));
  }
  res.status(405).json({ error: 'Method not allowed' });
}
