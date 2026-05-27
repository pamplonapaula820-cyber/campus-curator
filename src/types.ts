export interface Message {
  id: string;
  sender: 'me' | 'them';
  text?: string;
  imageUrl?: string;
  locationText?: string;
  locationImageUrl?: string;
  timestamp: string;
}

export interface Chat {
  id: string;
  otherUsername?: string; // 【问题4修复】bot 判断用真实 username
  user: {
    name: string;
    avatar: string;
    isOnline: boolean;
  };
  unreadCount: number;
  lastMessageTime: string;
  lastMessageText: string;
  messages: Message[];
}

export interface LostFoundItem {
  id: string;
  type: 'found' | 'lost';
  title: string;
  time: string;
  location: string;
  description: string;
  category: string;
  imageUrls: string[];
  contactName?: string;
  contactPhone?: string;
  agreeDisplayContact?: boolean;
  authorName: string;
  authorUsername?: string;
  authorMajor?: string;
  authorAvatar: string;
  verified?: boolean;
  extraAvatars?: string[];
  points?: number;
}

export interface HonorUser {
  rank: number;
  name: string;
  username?: string; // 【问题8修复】排行榜查自己用
  avatar: string;
  returnCount: number;
  points: number;
}

export interface GratitudeLetter {
  id: string;
  authorName: string;
  authorAvatar: string;
  time: string;
  content: string;
  likes: number;
  commentsCount: number;
  likedByMe?: boolean;
}

export interface FunStory {
  id: string;
  type: 'large' | 'psy' | 'border-primary';
  title: string;
  description: string;
  tag?: string;
  imageUrl?: string;
  clickCount?: number;
}
