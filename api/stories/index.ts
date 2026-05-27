import type { VercelRequest, VercelResponse } from '@vercel/node';
import { getSupabase } from '../_lib';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const supabase = getSupabase();

  if (req.method === 'GET') {
    const { data: stories, error } = await supabase
      .from('fun_stories')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) return res.status(500).json({ error: error.message });

    return res.json((stories || []).map((s: any) => ({
      id: s.id,
      type: s.type,
      title: s.title,
      description: s.description,
      tag: s.tag || undefined,
      imageUrl: s.image_url || undefined,
      clickCount: s.click_count || 0,
    })));
  }

  res.status(405).json({ error: 'Method not allowed' });
}
