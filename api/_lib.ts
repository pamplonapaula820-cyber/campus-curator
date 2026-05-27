import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

export function getSupabase() {
  const url = process.env.SUPABASE_URL || '';
  const key = process.env.SUPABASE_ANON_KEY || '';
  return createClient(url, key);
}

export function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password + 'campus_curator_salt').digest('hex');
}

export const BOT_USERNAMES = ['li_muchen', 'wang_xiaoyi', 'zhang_xiaochen', 'chen_siyu', 'shiquzhe'];

export const BOT_REPLIES_INIT: Record<string, string> = {
  li_muchen: '行！我把钥匙先放到学校失物招领办公室（行政楼 B-101），下午去取也行。',
  wang_xiaoyi: '没关系，我就经常丢三落四。我放在三号窗口阿姨那或者你告诉我，下午给你送去。',
  zhang_xiaochen: '太棒了！我下午第一节课下课就过去北门咖啡馆找你。真的万分感谢！',
  chen_siyu: '太赞了，这下我不用再重新去配钥匙了，等下见！',
  shiquzhe: '好的同学！那我们下午放学后约个时间碰面确认细节，可以吗？',
};

export const BOT_REPLIES_MSG: Record<string, string> = {
  li_muchen: '好的！我下午就去那边拿，非常感谢你！',
  wang_xiaoyi: '真的太感谢了，我这就过去！',
  zhang_xiaochen: '太好了，我马上到！',
  chen_siyu: '好嘞，稍等我一下！',
  shiquzhe: '收到！我们确认好时间地点就行。',
};

export function nowTime() {
  return new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
}
