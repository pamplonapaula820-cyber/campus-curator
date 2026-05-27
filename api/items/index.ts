import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createClient } from '@supabase/supabase-js';

function getSupabase() {
  return createClient(process.env.SUPABASE_URL || '', process.env.SUPABASE_ANON_KEY || '');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const supabase = getSupabase();

  if (req.method === 'GET') {
    const { data: items, error } = await supabase.from('items')
      .select('*, users!author_username(display_name,major,avatar)')
      .order('created_at', { ascending: false });
    if (error) return res.status(500).json({ error: error.message });

    return res.json((items || []).map((item: any) => {
      const u = item.users || {};
      return {
        id: item.id, type: item.type, title: item.title, time: item.time,
        location: item.location, description: item.description, category: item.category,
        imageUrls: item.image_urls || [], contactName: item.contact_name,
        contactPhone: item.contact_phone, agreeDisplayContact: item.agree_display_contact,
        authorName: u.display_name || '未知用户', authorUsername: item.author_username,
        authorMajor: u.major || '', authorAvatar: u.avatar || '',
        verified: item.verified, points: item.points
      };
    }));
  }

  if (req.method === 'POST') {
    const { type, title, location, description, category, imageUrls, contactName, contactPhone, agreeDisplayContact, authorUsername, points } = req.body;
    if (!type || !title || !location || !description || !category || !authorUsername)
      return res.status(400).json({ error: 'Missing required fields' });

    const itemId = `item-${Date.now()}`;
    const { error } = await supabase.from('items').insert([{
      id: itemId, type, title, time: '刚刚', location, description, category,
      image_urls: imageUrls || [], contact_name: contactName, contact_phone: contactPhone,
      agree_display_contact: !!agreeDisplayContact, author_username: authorUsername,
      verified: true, points: points || 20
    }]);
    if (error) return res.status(500).json({ error: error.message });

    const { data: user } = await supabase.from('users').select('published_count,points').eq('username', authorUsername).single();
    if (user) {
      await supabase.from('users').update({
        published_count: (user.published_count || 0) + 1,
        points: (user.points || 0) + 10
      }).eq('username', authorUsername);
    }

    const { data: ud } = await supabase.from('users').select('display_name,major,avatar').eq('username', authorUsername).single();
    return res.status(201).json({
      id: itemId, type, title, time: '刚刚', location, description, category,
      imageUrls: imageUrls || [], contactName, contactPhone, agreeDisplayContact: !!agreeDisplayContact,
      authorName: ud?.display_name || '未知用户', authorUsername,
      authorMajor: ud?.major || '', authorAvatar: ud?.avatar || '',
      verified: true, points: points || 20
    });
  }

  res.status(405).json({ error: 'Method not allowed' });
}
