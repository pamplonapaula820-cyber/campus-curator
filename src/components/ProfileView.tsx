import { Settings, HelpCircle, Bookmark, LogOut, ChevronRight, Award, Flame, Star } from 'lucide-react';
import { LostFoundItem } from '../types';

interface ProfileViewProps {
  userStats: {
    name: string;
    major: string;
    publishedCount: number;
    returnedCount: number;
    points: number;
    avatar: string;
  };
  myRank: number | null; // 【问题8修复】动态排名
  myActiveItems: LostFoundItem[];
  onSelectItem: (item: LostFoundItem) => void;
  onNavigateToLeaderboard: () => void;
  onLogout: () => void;
}

export default function ProfileView({
  userStats,
  myRank,
  myActiveItems,
  onSelectItem,
  onNavigateToLeaderboard,
  onLogout,
}: ProfileViewProps) {
  return (
    <div className="space-y-6 pb-10">
      {/* Profile Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-surface-container-low p-6 sm:p-8 border border-outline-variant/10">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-primary-container/20 rounded-full blur-3xl"></div>
        <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
          <div className="relative group shrink-0">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-surface-container-lowest shadow-lg">
              <img
                className="w-full h-full object-cover"
                src={userStats.avatar}
                alt="Profile picture"
              />
            </div>
            <button
              onClick={() => alert('已在后台完成微调头像～')}
              className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full shadow-md border-2 border-surface-container-lowest hover:scale-105 active:scale-90 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-xs">edit</span>
            </button>
          </div>
          <div className="text-center md:text-left space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
              {userStats.name}
            </h2>
            <p className="text-on-surface-variant text-sm font-semibold select-none">
              {userStats.major}
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-2">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                信用良好
              </span>
              <span className="bg-[#cd7f32]/10 text-[#cd7f32] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-0.5">
                <Flame className="w-3 h-3 h-3/6 text-[#cd7f32]" />
                活跃拾取者
              </span>
            </div>
          </div>
          <div className="md:ml-auto flex gap-3 shrink-0">
            <div className="bg-surface-container-lowest px-5 py-4 rounded-2xl text-center min-w-[90px] shadow-sm border border-outline-variant/5">
              <span className="block text-2xl font-black text-primary">{userStats.publishedCount}</span>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">已发布</span>
            </div>
            <div className="bg-surface-container-lowest px-5 py-4 rounded-2xl text-center min-w-[90px] shadow-sm border border-outline-variant/5">
              <span className="block text-2xl font-black text-primary">{userStats.returnedCount}</span>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">已找回</span>
            </div>
          </div>
        </div>
      </section>

      {/* Leaderboard Fast Entrance banner */}
      <section
        onClick={onNavigateToLeaderboard}
        className="bg-gradient-to-r from-primary to-primary-dim p-5 rounded-2xl text-white shadow-md hover:shadow-lg transition-all cursor-pointer flex justify-between items-center group relative overflow-hidden"
      >
        <div className="absolute -right-4 -top-8 w-24 h-24 bg-primary-container/20 rounded-full blur-2xl"></div>
        <div className="flex items-center gap-3.5 relative z-10">
          <div className="bg-white/20 w-11 h-11 rounded-full flex items-center justify-center shrink-0">
            <Award className="w-6 h-6 text-primary-container" />
          </div>
          <div>
            <h3 className="font-bold text-sm sm:text-base tracking-wide">我的校园荣誉排名</h3>
            <p className="text-white/85 text-xs mt-0.5 flex items-center gap-0.5">
              当前处于 <span className="font-bold text-primary-container">第 {myRank ?? '--'} 名</span> · 累积 <span className="font-bold text-primary-container">{userStats.points}</span> 积分
              <Star className="w-3 h-3 h-3/6 text-primary-container fill-current" />
            </p>
          </div>
        </div>
        <ChevronRight className="w-6 h-6 text-[#edfcff] group-hover:translate-x-1.5 transition-transform relative z-10" />
      </section>

      {/* Bento Grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Active Posts list */}
        <section className="md:col-span-8 bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm border border-outline-variant/10">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-headline text-lg sm:text-xl font-bold flex items-center gap-2 text-on-surface">
              <span className="material-symbols-outlined text-primary fill-current">dataset</span>
              正在寻找与发布
            </h3>
            <span className="text-xs text-outline font-semibold select-none">
              全部动态 ({myActiveItems.length})
            </span>
          </div>

          <div className="space-y-4">
            {myActiveItems.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="group flex items-center gap-4 p-3.5 rounded-2xl bg-surface-container-low hover:bg-surface-container-high transition-all pointer-events-auto cursor-pointer border border-transparent hover:border-primary/5"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-outline-variant/10">
                  <img
                    className="w-full h-full object-cover"
                    src={item.imageUrls[0]}
                    alt={item.title}
                  />
                </div>
                <div className="flex-grow min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${
                      item.type === 'lost'
                        ? 'bg-red-50 text-[#a83836]'
                        : 'bg-primary/10 text-primary'
                    }`}>
                      {item.type === 'lost' ? '失物' : '招领'}
                    </span>
                    <span className="text-[10px] text-outline font-light">{item.time}发布</span>
                  </div>
                  <h4 className="font-bold text-on-surface truncate text-sm">
                    {item.title}
                  </h4>
                  <p className="text-xs text-on-surface-variant truncate">
                    {item.description}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-outline group-hover:translate-x-1 transition-transform shrink-0" />
              </div>
            ))}

            {myActiveItems.length === 0 && (
              <p className="text-center text-outline text-xs py-10 font-medium">还没有发布任何失物招领，你的列表是空的哦</p>
            )}
          </div>
        </section>

        {/* Quick Links side links */}
        <div className="md:col-span-4 flex flex-col gap-4">
          {/* My Collections */}
          <div
            onClick={() => alert('我的收藏夹管理：暂无收藏贴！您可在首页查看详情时，点击右上角的收藏。')}
            className="group bg-surface-container-lowest p-6 rounded-3xl shadow-sm hover:shadow-md transition-all cursor-pointer relative overflow-hidden border border-outline-variant/10"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Bookmark className="w-16 h-16 text-primary" />
            </div>
            <div className="relative">
              <div className="bg-primary/10 w-11 h-11 rounded-full flex items-center justify-center mb-4 text-primary">
                <Bookmark className="w-5 h-5" />
              </div>
              <h3 className="font-headline font-bold text-base text-on-surface">我的收藏</h3>
              <p className="text-xs text-on-surface-variant mt-1">保存感兴趣的帖子</p>
            </div>
          </div>

          {/* Settings & Help Column */}
          <div className="grid grid-cols-2 gap-3">
            <div
              onClick={() => alert('设置中心已加载默认配置 (Vite + React HMR Disable)')}
              className="bg-surface-container-low hover:bg-primary-container/20 p-5 rounded-2xl transition-colors cursor-pointer text-center border border-outline-variant/5 flex flex-col items-center justify-center"
            >
              <Settings className="w-5 h-5 text-primary mb-2" />
              <span className="text-xs font-bold text-on-surface">设置</span>
            </div>
            <div
              onClick={() => alert('常见问题解答：\n1. 归还物品可以获得 50 积分奖励。\n2. 高价值物品发布系统会进行核准。')}
              className="bg-surface-container-low hover:bg-primary-container/20 p-5 rounded-2xl transition-colors cursor-pointer text-center border border-outline-variant/5 flex flex-col items-center justify-center"
            >
              <HelpCircle className="w-5 h-5 text-primary mb-2" />
              <span className="text-xs font-bold text-on-surface">帮助中心</span>
            </div>
          </div>

          {/* Logout Card */}
          <div
            onClick={onLogout}
            className="bg-surface-container-lowest p-4.5 rounded-2xl border border-outline-variant/15 flex items-center justify-between cursor-pointer hover:bg-red-50/40 transition-colors"
          >
            <div className="flex items-center gap-3">
              <LogOut className="w-5 h-5 text-[#a83836]" />
              <span className="font-bold text-on-surface text-sm">退出登录</span>
            </div>
            <ChevronRight className="w-4 h-4 text-outline" />
          </div>
        </div>
      </div>
    </div>
  );
}
