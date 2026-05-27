import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, PlusCircle, User, MessageCircle, Home, Bell, Search, Settings2, ShieldCheck, Heart, Share2, HelpCircle } from 'lucide-react';

import { LostFoundItem, Chat, Message, GratitudeLetter, FunStory, HonorUser } from './types';
import {
  INITIAL_ITEMS,
  INITIAL_CHATS,
  INITIAL_LEADERBOARD,
  INITIAL_GRATITUDE_WALL,
  INITIAL_FUN_STORIES,
} from './data';

import HomeView from './components/HomeView';
import DiscoverView from './components/DiscoverView';
import PostView from './components/PostView';
import MessagesView from './components/MessagesView';
import ProfileView from './components/ProfileView';
import LeaderboardView from './components/LeaderboardView';
import ItemDetailView from './components/ItemDetailView';
import ChatDetail from './components/ChatDetail';
import LoginView from './components/LoginView';

export default function App() {
  // Current authenticated campus user session
  const [currentUser, setCurrentUser] = useState<{
    username: string;
    displayName: string;
    major: string;
    avatar: string;
    points: number;
    publishedCount: number;
    returnedCount: number;
  } | null>(() => {
    const saved = localStorage.getItem('campus_current_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  // Global States
  const [items, setItems] = useState<LostFoundItem[]>(INITIAL_ITEMS);
  const [chats, setChats] = useState<Chat[]>(INITIAL_CHATS);
  const [leaders, setLeaders] = useState<HonorUser[]>(INITIAL_LEADERBOARD);
  const [gratitudeLetters, setGratitudeLetters] = useState<GratitudeLetter[]>(INITIAL_GRATITUDE_WALL);
  const [funStories, setFunStories] = useState<FunStory[]>(INITIAL_FUN_STORIES);

  // Fetch functions
  const fetchItems = async () => {
    try {
      const response = await fetch('/api/items');
      const data = await response.json();
      if (response.ok) setItems(data);
    } catch (err) {
      console.error('Failed to fetch items:', err);
    }
  };

  const fetchChats = async () => {
    if (!currentUser) return;
    try {
      const response = await fetch(`/api/chats?username=${currentUser.username}`);
      const data = await response.json();
      if (response.ok) setChats(data);
    } catch (err) {
      console.error('Failed to fetch chats:', err);
    }
  };

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch('/api/leaderboard');
      const data = await response.json();
      if (response.ok) setLeaders(data);
    } catch (err) {
      console.error('Failed to fetch leaderboard:', err);
    }
  };

  const fetchGratitude = async () => {
    if (!currentUser) return;
    try {
      const response = await fetch(`/api/gratitude?username=${currentUser.username}`);
      const data = await response.json();
      if (response.ok) setGratitudeLetters(data);
    } catch (err) {
      console.error('Failed to fetch gratitude:', err);
    }
  };

  const fetchStories = async () => {
    try {
      const response = await fetch('/api/stories');
      const data = await response.json();
      if (response.ok) setFunStories(data);
    } catch (err) {
      console.error('Failed to fetch stories:', err);
    }
  };

  // Load initial data
  useEffect(() => {
    fetchItems();
    fetchLeaderboard();
    fetchStories();
  }, []);

  // Load user specific data
  useEffect(() => {
    if (currentUser) {
      fetchChats();
      fetchGratitude();
    }
  }, [currentUser]);

  // Layout Tab navigation
  const [currentTab, setCurrentTab] = useState<'home' | 'discover' | 'post' | 'messages' | 'profile'>('home');

  // Extended view overlays
  const [activeItem, setActiveItem] = useState<LostFoundItem | null>(null);
  const [activeChat, setActiveChat] = useState<Chat | null>(null);
  const [showLeaderboard, setShowLeaderboard] = useState<boolean>(false);

  // Quick Action Modals
  const [claimModal, setClaimModal] = useState<{ isOpen: boolean; itemName: string; location: string; authorUsername: string }>({
    isOpen: false,
    itemName: '',
    location: '',
    authorUsername: 'shiquzhe',
  });

  const hotspotsNotice = '第一教学楼 A座近期遗失物品较多。据统计，过去48小时内该区域共有8起物品遗失报告，请同学们在下课时仔细检查随身财物。';

  // State handlers
  const handleLikeLetter = async (letterId: string) => {
    if (!currentUser) return;
    const letter = gratitudeLetters.find((l) => l.id === letterId);
    if (!letter) return;
    const liked = !letter.likedByMe;
    // 【问题7修复】保存操作前快照，出错时用快照回滚，避免竞态计数错乱
    const snapshot = { likedByMe: letter.likedByMe, likes: letter.likes };
    
    // Optimistic UI update
    setGratitudeLetters((prev) =>
      prev.map((letItem) => {
        if (letItem.id === letterId) {
          return {
            ...letItem,
            likedByMe: liked,
            likes: liked ? letItem.likes + 1 : letItem.likes - 1,
          };
        }
        return letItem;
      })
    );

    try {
      const endpoint = liked ? `/api/gratitude/${letterId}/like` : `/api/gratitude/${letterId}/unlike`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: currentUser.username }),
      });
      if (!response.ok) {
        throw new Error('操作失败');
      }
    } catch (err) {
      console.error(err);
      // 用快照回滚，而非再次计算
      setGratitudeLetters((prev) =>
        prev.map((letItem) => {
          if (letItem.id === letterId) {
            return { ...letItem, likedByMe: snapshot.likedByMe, likes: snapshot.likes };
          }
          return letItem;
        })
      );
    }
  };

  // 【问题6修复】不再弹 alert，改为在 Discover 页内展示故事内容
  const [activeStory, setActiveStory] = useState<{ title: string; description: string } | null>(null);

  const handleReadStory = async (storyId: string) => {
    const story = funStories.find(s => s.id === storyId);
    if (story) {
      setActiveStory({ title: story.title, description: story.description });
    }

    // Optimistic click count update
    setFunStories((prev) =>
      prev.map((s) => {
        if (s.id === storyId) {
          return { ...s, clickCount: (s.clickCount || 0) + 1 };
        }
        return s;
      })
    );

    try {
      await fetch(`/api/stories/${storyId}/click`, { method: 'POST' });
    } catch (err) {
      console.error(err);
    }
  };

  const handlePublishItem = async (newItem: Omit<LostFoundItem, 'id' | 'time'>) => {
    if (!currentUser) return;
    try {
      const response = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newItem,
          authorUsername: currentUser.username,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || '发布失败');
      }

      setItems((prev) => [data, ...prev]);

      // Update current user points & published count
      const updatedUser = {
        ...currentUser,
        publishedCount: currentUser.publishedCount + 1,
        points: currentUser.points + 10,
      };
      setCurrentUser(updatedUser);
      localStorage.setItem('campus_current_user', JSON.stringify(updatedUser));

      // Refresh leaderboard after publishing
      fetchLeaderboard();

      alert('🥳 信息发布成功！您已获得 +10 寻物积分大礼包包！可以切换回首页查看您的置顶信息哦。');
      setCurrentTab('home');
    } catch (err: any) {
      alert(`发布失败: ${err.message}`);
    }
  };

  const handleInitiateContact = async (recipientUsername: string, itemName: string) => {
    if (!currentUser) return;
    try {
      const myDisplayName = currentUser.displayName;
      const initialMessageText = `你好，我是${myDisplayName}！我在平台上看到了你遗失/拾获的【${itemName}】，想和你确认下细节。`;
      
      const response = await fetch('/api/chats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user1_username: currentUser.username,
          user2_username: recipientUsername,
          lastMessageText: initialMessageText,
          lastMessageTime: '刚刚'
        })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || '创建聊天失败');
      }

      const chatId = data.id;
      
      // Fetch updated chats list
      const chatsRes = await fetch(`/api/chats?username=${currentUser.username}`);
      const updatedChats = await chatsRes.json();
      if (chatsRes.ok) {
        setChats(updatedChats);
        const active = updatedChats.find((c: any) => c.id === chatId);
        if (active) {
          setActiveChat(active);
        }
      }

      setActiveItem(null);
      setCurrentTab('messages');
    } catch (err: any) {
      alert(`无法发起联系: ${err.message}`);
    }
  };

  const handleSendMessage = async (chatId: string, text: string, extra?: Partial<Message>) => {
    if (!currentUser) return;
    const timestamp = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
    
    // 1. Optimistic UI update
    const tempMsgId = `msg-temp-${Date.now()}`;
    const freshMessage: Message = {
      id: tempMsgId,
      sender: extra?.sender || 'me',
      text,
      imageUrl: extra?.imageUrl,
      locationText: extra?.locationText,
      locationImageUrl: extra?.locationImageUrl,
      timestamp,
    };

    setChats((prev) =>
      prev.map((chat) => {
        if (chat.id === chatId) {
          return {
            ...chat,
            lastMessageText: text || '发送了媒体消息',
            lastMessageTime: timestamp,
            messages: [...chat.messages, freshMessage],
          };
        }
        return chat;
      })
    );

    // Keep active chat screen updated with optimistic message
    setActiveChat((prevActive) => {
      if (prevActive && prevActive.id === chatId) {
        return {
          ...prevActive,
          lastMessageText: text || '发送了媒体消息',
          lastMessageTime: timestamp,
          messages: [...prevActive.messages, freshMessage],
        };
      }
      return prevActive;
    });

    try {
      const response = await fetch(`/api/chats/${chatId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderUsername: currentUser.username,
          text,
          imageUrl: extra?.imageUrl,
          locationText: extra?.locationText,
          locationImageUrl: extra?.locationImageUrl,
          timestamp,
        }),
      });
      
      if (!response.ok) {
        throw new Error('发送消息失败');
      }

      // 【问题4修复】用 otherUsername（真实 username）判断 bot，而非显示名
      const chat = chats.find(c => c.id === chatId);
      const BOT_USERNAMES = ['li_muchen', 'wang_xiaoyi', 'zhang_xiaochen', 'chen_siyu', 'shiquzhe'];
      const isBot = chat && BOT_USERNAMES.includes(chat.otherUsername || '');
      
      const delay = isBot ? 1200 : 300;
      setTimeout(async () => {
        const chatsRes = await fetch(`/api/chats?username=${currentUser.username}`);
        if (chatsRes.ok) {
          const updatedChats = await chatsRes.json();
          setChats(updatedChats);
          const active = updatedChats.find((c: any) => c.id === chatId);
          if (active) {
            setActiveChat(active);
          }
        }
      }, delay);
    } catch (err) {
      console.error(err);
      const fetchAndReset = async () => {
        const chatsRes = await fetch(`/api/chats?username=${currentUser.username}`);
        if (chatsRes.ok) {
          const updatedChats = await chatsRes.json();
          setChats(updatedChats);
          const active = updatedChats.find((c: any) => c.id === chatId);
          if (active) {
            setActiveChat(active);
          }
        }
      };
      fetchAndReset();
    }
  };

  const handleMarkAsReturned = async (itemId: string) => {
    if (!currentUser) return;
    const item = items.find((i) => i.id === itemId);
    if (!item) return;

    try {
      const response = await fetch(`/api/items/${itemId}/return`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: currentUser.username }),
      });
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || '操作失败');
      }

      alert(`恭喜！【${item.title}】的归还/认领已成功处理！您获得了 +50 寻物积分奖励！`);
      
      if (data.user) {
        setCurrentUser(data.user);
        localStorage.setItem('campus_current_user', JSON.stringify(data.user));
      }

      fetchItems();
      fetchLeaderboard();
      setActiveItem(null);
    } catch (err: any) {
      alert(`操作失败: ${err.message}`);
    }
  };

  const handleClearAllUnread = () => {
    setChats((prev) => prev.map((c) => ({ ...c, unreadCount: 0 })));
    alert('已在平台后台标记全部对话为已读状态。');
  };

  // Filter Items posted by logged in user【问题3修复】去掉硬编码的 item-keychain
  const myActiveItems = items.filter(
    (item) => currentUser && item.authorUsername === currentUser.username
  );

  // 【问题8修复】动态计算当前用户在排行榜中的名次
  const myRank = currentUser
    ? (leaders.find(l => l.username === currentUser.username)?.rank ?? null)
    : null;

  // Auth Gate Integration
  if (!currentUser) {
    return <LoginView onLoginSuccess={(u) => setCurrentUser(u)} />;
  }

  return (
    <div className="bg-surface text-on-surface min-h-screen">
      {/* Dynamic Global TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-40 bg-[#f6faf8]/85 backdrop-blur-xl border-b border-[#006976]/5 shadow-[0_4px_30px_rgba(0,105,118,0.02)]">
        <div className="flex items-center justify-between px-6 py-4 max-w-screen-xl mx-auto h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container shadow-inner">
              <img
                src={currentUser.avatar}
                alt="My avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="font-extrabold text-xl tracking-tight text-primary font-headline flex items-center gap-1.5">
              校园拾光
              <span className="text-[10px] bg-primary-container/40 text-on-primary-container px-2 py-0.5 rounded-full font-bold select-none tracking-normal font-sans shadow-sm">
                校园助手
              </span>
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => alert(`【系统通知中心】：您有新收到的私信，请进入下方“消息”标签参与对话。`)}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high text-primary relative active:scale-95 transition-all"
            >
              <Bell className="w-5 h-5 shrink-0" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#a83836] rounded-full"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="pt-20 pb-32 px-4 max-w-screen-md mx-auto">
        <AnimatePresence mode="wait">
          {/* Detail overlay */}
          {activeItem && (
            <motion.div
              key="detail-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <ItemDetailView
                item={activeItem}
                onBack={() => setActiveItem(null)}
                onInitiateContact={handleInitiateContact}
                onMarkAsReturned={handleMarkAsReturned}
              />
            </motion.div>
          )}

          {/* Active Chat room dialog overlay */}
          {activeChat && !activeItem && (
            <motion.div
              key="chat-view"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <ChatDetail
                chat={activeChat}
                onBack={() => {
                  // set unread to zero upon leaving chat
                  setChats((prev) =>
                    prev.map((c) => (c.id === activeChat.id ? { ...c, unreadCount: 0 } : c))
                  );
                  setActiveChat(null);
                }}
                onSendMessage={handleSendMessage}
              />
            </motion.div>
          )}

          {/* Leaderboard points overlay view */}
          {showLeaderboard && !activeItem && !activeChat && (
            <motion.div
              key="leaderboard-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <LeaderboardView leaders={leaders} onBack={() => setShowLeaderboard(false)} />
            </motion.div>
          )}

          {/* Core Tabs content matching current selected index */}
          {!activeItem && !activeChat && !showLeaderboard && (
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18 }}
            >
              {currentTab === 'home' && (
                <HomeView
                  items={items}
                  onSelectItem={setActiveItem}
                  onNavigateToPost={() => setCurrentTab('post')}
                  onOpenQuickClaim={(itemName, location, authorUsername) =>
                    setClaimModal({ isOpen: true, itemName, location, authorUsername: authorUsername || 'shiquzhe' })
                  }
                  onRequestChat={(username) => handleInitiateContact(username, '耳机')}
                />
              )}

              {currentTab === 'discover' && (
                <DiscoverView
                  hotspotsNotice={hotspotsNotice}
                  gratitudeLetters={gratitudeLetters}
                  funStories={funStories}
                  onLikeLetter={handleLikeLetter}
                  onReadStory={handleReadStory}
                />
              )}

              {currentTab === 'post' && <PostView onPublish={handlePublishItem} currentUser={currentUser} />}

              {currentTab === 'messages' && (
                <MessagesView
                  chats={chats}
                  onSelectChat={(chat) => {
                    setActiveChat(chat);
                  }}
                  onClearAllUnread={handleClearAllUnread}
                />
              )}

              {currentTab === 'profile' && (
                <ProfileView
                  userStats={{
                    name: currentUser.displayName,
                    major: currentUser.major,
                    publishedCount: currentUser.publishedCount,
                    returnedCount: currentUser.returnedCount,
                    points: currentUser.points,
                    avatar: currentUser.avatar,
                  }}
                  myRank={myRank}
                  myActiveItems={myActiveItems}
                  onSelectItem={setActiveItem}
                  onNavigateToLeaderboard={() => setShowLeaderboard(true)}
                  onLogout={() => {
                    localStorage.removeItem('campus_current_user');
                    setCurrentUser(null);
                    alert('您已退出登录。感谢回到校园拾光！');
                  }}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Bottom Navigation bar with glassmorphism */}
      <nav className="fixed bottom-0 left-0 w-full z-40 bg-[#f6faf8]/80 backdrop-blur-2xl rounded-t-[2.5rem] shadow-[0_-8px_40px_rgba(0,105,118,0.06)] border-t border-primary/5 select-none antialiased">
        <div className="flex justify-around items-center px-4 pb-6 pt-3 max-w-screen-md mx-auto">
          {/* HOME */}
          <button
            onClick={() => {
              setActiveItem(null);
              setActiveChat(null);
              setShowLeaderboard(false);
              setCurrentTab('home');
            }}
            className={`flex flex-col items-center justify-center p-2.5 transition-all text-xs font-bold font-headline select-none pointer-events-auto cursor-pointer ${
              currentTab === 'home' && !activeItem && !activeChat && !showLeaderboard
                ? 'text-primary scale-110'
                : 'text-[#2a3433]/55 hover:text-primary'
            }`}
          >
            <Home className="w-5.5 h-5.5 mb-1" />
            <span>首页</span>
          </button>

          {/* DISCOVER */}
          <button
            onClick={() => {
              setActiveItem(null);
              setActiveChat(null);
              setShowLeaderboard(false);
              setCurrentTab('discover');
            }}
            className={`flex flex-col items-center justify-center p-2.5 transition-all text-xs font-bold font-headline select-none pointer-events-auto cursor-pointer ${
              currentTab === 'discover' && !activeItem && !activeChat && !showLeaderboard
                ? 'text-primary scale-110'
                : 'text-[#2a3433]/55 hover:text-primary'
            }`}
          >
            <Compass className="w-5.5 h-5.5 mb-1" />
            <span>发现</span>
          </button>

          {/* POST - Styled Floating action style */}
          <button
            onClick={() => {
              setActiveItem(null);
              setActiveChat(null);
              setShowLeaderboard(false);
              setCurrentTab('post');
            }}
            className={`flex flex-col items-center justify-center bg-primary text-white rounded-full p-4.5 shadow-lg shadow-primary/25 scale-110 -translate-y-4 transition-all hover:bg-primary-dim hover:scale-115 active:scale-95 cursor-pointer`}
          >
            <PlusCircle className="w-6.5 h-6.5" />
          </button>

          {/* CHATS - MESSAGES */}
          <button
            onClick={() => {
              setActiveItem(null);
              setActiveChat(null);
              setShowLeaderboard(false);
              setCurrentTab('messages');
            }}
            className={`flex flex-col items-center justify-center p-2.5 transition-all text-xs font-bold font-headline select-none relative pointer-events-auto cursor-pointer ${
              currentTab === 'messages' && !activeItem && !activeChat && !showLeaderboard
                ? 'text-primary scale-110'
                : 'text-[#2a3433]/55 hover:text-primary'
            }`}
          >
            <MessageCircle className="w-5.5 h-5.5 mb-1" />
            <span>消息</span>
            {chats.some((c) => c.unreadCount > 0) && (
              <span className="absolute top-2 right-4.5 w-2 h-2 bg-[#a83836] rounded-full"></span>
            )}
          </button>

          {/* MY PROFILE - LEADERBOARD */}
          <button
            onClick={() => {
              setActiveItem(null);
              setActiveChat(null);
              setShowLeaderboard(false);
              setCurrentTab('profile');
            }}
            className={`flex flex-col items-center justify-center p-2.5 transition-all text-xs font-bold font-headline select-none pointer-events-auto cursor-pointer ${
              (currentTab === 'profile' || showLeaderboard) && !activeItem && !activeChat
                ? 'text-primary scale-110'
                : 'text-[#2a3433]/55 hover:text-primary'
            }`}
          >
            <User className="w-5.5 h-5.5 mb-1" />
            <span>我的</span>
          </button>
        </div>
      </nav>

      {/* CLAIM / INTERACTION QUICK DIALOG POPUP */}
      <AnimatePresence>
        {claimModal.isOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* backdrop filter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setClaimModal({ isOpen: false, itemName: '', location: '', authorUsername: 'shiquzhe' })}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            ></motion.div>

            {/* modal body box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-surface rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl relative z-10 border border-outline-variant/15 text-center space-y-6"
            >
              <div className="w-16 h-16 bg-primary-container/20 rounded-full flex items-center justify-center text-primary mx-auto">
                <ShieldCheck className="w-8 h-8 text-primary" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-on-surface">安全认领申请</h3>
                <p className="text-sm text-on-surface-variant font-medium">
                  您正在向系统提交针对拾取物品 <span className="font-extrabold text-primary">【{claimModal.itemName}】</span> 的认领细节申请。确认后系统将帮您建立一对一安全私信，请提供特征、发现细节进行确认。
                </p>
              </div>

              <div className="bg-surface-container-low p-4 rounded-2xl text-left border border-outline-variant/5">
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  <span className="font-bold text-primary">注意事项：</span>物品交接建议在学校食堂、自习室或门卫室，切勿事先支付任何邮资。
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setClaimModal({ isOpen: false, itemName: '', location: '', authorUsername: 'shiquzhe' })}
                  className="py-3 bg-surface-container-high rounded-full font-bold text-xs hover:bg-surface-container-highest cursor-pointer"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    const itemName = claimModal.itemName;
                    const authorUsername = claimModal.authorUsername;
                    setClaimModal({ isOpen: false, itemName: '', location: '', authorUsername: 'shiquzhe' });
                    handleInitiateContact(authorUsername, itemName); // 【问题9修复】联系真实发布者
                  }}
                  className="py-3 bg-primary text-white rounded-full font-bold text-xs hover:bg-primary-dim transition-all shadow-md shadow-primary/10 cursor-pointer"
                >
                  确认认领
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 【问题6修复】趣味微帖详情弹窗 */}
      <AnimatePresence>
        {activeStory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveStory(null)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-surface rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl relative z-10 border border-outline-variant/15 space-y-4"
            >
              <h3 className="text-lg font-bold text-on-surface">{activeStory.title}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{activeStory.description}</p>
              <button
                onClick={() => setActiveStory(null)}
                className="w-full py-3 bg-primary text-white rounded-full font-bold text-sm hover:bg-primary-dim transition-all cursor-pointer"
              >
                关闭
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
