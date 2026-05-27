import { ArrowLeft, Star, Info, Award, HelpCircle, Heart } from 'lucide-react';
import { HonorUser } from '../types';

interface LeaderboardViewProps {
  leaders: HonorUser[];
  onBack: () => void;
}

export default function LeaderboardView({ leaders, onBack }: LeaderboardViewProps) {
  return (
    <div className="space-y-6 pb-10">
      {/* Top Header */}
      <header className="flex items-center gap-3 py-1">
        <button
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-all shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5 text-primary" />
        </button>
        <h2 className="font-headline font-bold text-2xl text-on-surface">积分荣誉榜</h2>
      </header>

      {/* Hero Stats Card */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-dim p-6 text-on-primary shadow-lg border border-primary/10">
        <div className="relative z-10 flex justify-between items-end">
          <div className="space-y-1">
            <h3 className="text-on-primary/80 font-semibold text-xs tracking-wider uppercase">我的当前排名</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl sm:text-5xl font-black tracking-tighter text-[#edfcff]">第 24</span>
              <span className="text-[13px] font-bold text-on-primary">名</span>
            </div>
          </div>
          <div className="text-right space-y-1">
            <h3 className="text-on-primary/80 font-semibold text-xs tracking-wider uppercase">累积尊享积分</h3>
            <div className="flex items-baseline justify-end gap-1">
              <span className="text-3xl sm:text-4xl font-bold tracking-tight text-[#edfcff]">1,280</span>
              <Star className="w-5 h-5 fill-current text-primary-container" />
            </div>
          </div>
        </div>
        {/* Decorative glass elements */}
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-primary-container/20 rounded-full blur-3xl"></div>
      </section>

      {/* Bento Grid Rules & Badge Section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Rules Card */}
        <div className="md:col-span-8 bg-surface-container-low rounded-3xl p-6 border border-outline-variant/10">
          <div className="flex items-center gap-2 mb-4">
            <Info className="w-5 h-5 text-primary shrink-0" />
            <h3 className="font-bold text-base text-primary">积分获取指南</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-surface-container-lowest p-4 rounded-2xl flex items-center gap-3 shadow-sm border border-outline-variant/5">
              <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-xl">post_add</span>
              </div>
              <div className="min-w-0">
                <p className="font-bold text-sm text-on-surface">发布招领</p>
                <p className="text-xs text-on-surface-variant font-medium">+10 积分</p>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-4 rounded-2xl flex items-center gap-3 shadow-sm border border-outline-variant/5">
              <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-xl">handshake</span>
              </div>
              <div className="min-w-0">
                <p className="font-bold text-sm text-[#006976]">成功归还</p>
                <p className="text-xs text-on-surface-variant font-medium">+50 积分</p>
              </div>
            </div>
          </div>
        </div>

        {/* Medal Badge card */}
        <div className="md:col-span-4 bg-primary-container/15 rounded-3xl p-6 flex flex-col items-center justify-center text-center border border-primary-container/20">
          <div className="w-14 h-14 bg-surface-container-lowest rounded-full flex items-center justify-center shadow-md mb-3 border-2 border-primary-container text-primary">
            <Award className="w-8 h-8 text-primary" />
          </div>
          <h3 className="font-bold text-primary text-sm tracking-wide">拾金不昧勋章</h3>
          <p className="text-xs text-on-surface-variant mt-1 font-medium">已成功归还 12 次</p>
        </div>
      </div>

      {/* Leaderboard Table List list */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="font-bold text-lg tracking-tight text-on-surface">校园拾光榜 · Top 10</h3>
          <span className="text-xs font-bold text-primary-dim bg-primary-container/20 px-3 py-1.5 rounded-full select-none">
            每日 0:00 更新
          </span>
        </div>

        <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm border border-outline-variant/10">
          {leaders.map((leader, i) => {
            const isGold = i === 0;
            const isSilver = i === 1;
            const isBronze = i === 2;

            let rankClass = 'text-on-surface-variant font-black italic';
            let rankColor = 'text-[#56615f]';
            let gradientClass = 'bg-transparent';
            let borderStroke = 'border-transparent';

            if (isGold) {
              rankClass = 'text-[#FFD700]';
              rankColor = 'text-[#FFD700]';
              gradientClass = 'bg-gradient-to-r from-[#ffd700]/10 via-[#ffd700]/2 to-transparent';
              borderStroke = 'border-[#FFD700]';
            } else if (isSilver) {
              rankClass = 'text-[#C0C0C0]';
              rankColor = 'text-[#C0C0C0]';
              gradientClass = 'bg-gradient-to-r from-[#c0c0c0]/10 via-[#c0c0c0]/2 to-transparent';
              borderStroke = 'border-[#C0C0C0]';
            } else if (isBronze) {
              rankClass = 'text-[#cd7f32]';
              rankColor = 'text-[#cd7f32]';
              gradientClass = 'bg-gradient-to-r from-[#cd7f32]/10 via-[#cd7f32]/2 to-transparent';
              borderStroke = 'border-[#cd7f32] border-opacity-70';
            }

            return (
              <div
                key={leader.name}
                className={`flex items-center p-4 ${gradientClass} transition-colors border-b border-surface-container-low last:border-b-0`}
              >
                {/* Ranking column */}
                <div className="w-10 text-center flex justify-center shrink-0">
                  {isGold || isSilver || isBronze ? (
                    <Award className={`w-7 h-7 ${rankColor}`} />
                  ) : (
                    <span className="text-sm font-black italic text-outline">{leader.rank}</span>
                  )}
                </div>

                {/* Avatar */}
                <div className={`ml-4 w-12 h-12 rounded-full border-2 ${borderStroke} p-0.5 shrink-0 overflow-hidden`}>
                  <img
                    className="w-full h-full object-cover rounded-full"
                    src={leader.avatar}
                    alt={leader.name}
                  />
                </div>

                {/* Info */}
                <div className="ml-4 flex-1 min-w-0">
                  <p className="font-bold text-on-surface text-sm sm:text-base truncate">{leader.name}</p>
                  <p className="text-xs text-on-surface-variant">归还 {leader.returnCount} 次</p>
                </div>

                {/* Points */}
                <div className="text-right shrink-0">
                  <p className="font-black text-primary text-base sm:text-lg flex items-center justify-end gap-0.5">
                    {leader.points.toLocaleString()}
                  </p>
                  <p className="text-[9px] uppercase tracking-widest text-[#56615f] font-bold font-headline">
                    Points
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
