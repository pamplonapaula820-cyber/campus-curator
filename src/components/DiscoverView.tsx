import { useState } from 'react';
import { Search, Heart, MessageSquare, Megaphone, HelpCircle } from 'lucide-react';
import { GratitudeLetter, FunStory } from '../types';

interface DiscoverViewProps {
  hotspotsNotice: string;
  gratitudeLetters: GratitudeLetter[];
  funStories: FunStory[];
  onLikeLetter: (id: string) => void;
  onReadStory: (id: string) => void;
}

export default function DiscoverView({
  hotspotsNotice,
  gratitudeLetters,
  funStories,
  onLikeLetter,
  onReadStory,
}: DiscoverViewProps) {
  const [discSearchQuery, setDiscSearchQuery] = useState('');

  const filteredLetters = gratitudeLetters.filter((letter) =>
    letter.content.toLowerCase().includes(discSearchQuery.toLowerCase()) ||
    letter.authorName.toLowerCase().includes(discSearchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-10">
      {/* Search Bar */}
      <section>
        <div className="relative">
          <input
            className="w-full h-14 pl-12 pr-6 bg-surface-container-highest border-none rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary-container focus:bg-white transition-all duration-300 text-on-surface placeholder:text-outline font-body text-sm"
            placeholder="搜索感谢信、热点或趣事..."
            type="text"
            value={discSearchQuery}
            onChange={(e) => setDiscSearchQuery(e.target.value)}
            id="discover_search_input"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
        </div>
      </section>

      {/* Campus Hotspots (校园热点) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-xl font-bold tracking-tight text-on-surface flex items-center gap-1.5">
            <span className="w-1.5 h-5 bg-primary rounded-full inline-block"></span>
            校园热点
          </h2>
          <span className="text-primary text-xs font-semibold cursor-pointer hover:underline">查看更多</span>
        </div>
        <div className="bg-primary-container/20 rounded-3xl p-5 flex items-start gap-4 relative overflow-hidden border border-primary-container/10">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl"></div>
          <div className="bg-primary text-on-primary w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-sm shadow-primary/25">
            <Megaphone className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-on-primary-container leading-tight text-base">第一教学楼 A座 近期遗失物品较多</h3>
            <p className="text-sm text-on-primary-container/80 leading-relaxed">
              {hotspotsNotice || '据统计，过去48小时内该区域共有8起物品遗失报告，请同学们在下课时仔细检查随身财物。'}
            </p>
          </div>
        </div>
      </section>

      {/* Gratitude Wall (感谢信墙) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-xl font-bold tracking-tight text-on-surface flex items-center gap-1.5">
            <span className="w-1.5 h-5 bg-primary rounded-full inline-block"></span>
            感谢信墙
          </h2>
          <HelpCircle className="w-5 h-5 text-primary opacity-80 cursor-help" />
        </div>
        <div className="grid grid-cols-1 gap-4">
          {filteredLetters.map((letter) => (
            <div
              key={letter.id}
              className="bg-surface-container-lowest rounded-3xl p-5 flex flex-col gap-4 shadow-sm border border-outline-variant/10 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3">
                <img
                  alt="Avatar"
                  className="w-10 h-10 rounded-full object-cover border border-outline-variant/10"
                  src={letter.authorAvatar}
                />
                <div>
                  <p className="font-bold text-sm text-on-surface">{letter.authorName}</p>
                  <p className="text-[10px] text-outline uppercase tracking-wider font-semibold font-headline">
                    {letter.time}
                  </p>
                </div>
              </div>
              <p className="text-on-surface/90 leading-relaxed text-sm">
                {letter.content}
              </p>
              <div className="flex items-center gap-6 pt-2 border-t border-surface-container-low">
                <button
                  onClick={() => onLikeLetter(letter.id)}
                  className={`flex items-center gap-1.5 transition-colors cursor-pointer group ${
                    letter.likedByMe ? 'text-[#a83836]' : 'text-primary'
                  }`}
                >
                  <Heart
                    className={`w-5 h-5 transition-transform group-hover:scale-115 ${
                      letter.likedByMe ? 'fill-current' : ''
                    }`}
                  />
                  <span className="text-xs font-bold">{letter.likes}</span>
                </button>
                <div className="flex items-center gap-1.5 text-outline">
                  <MessageSquare className="w-4 h-4" />
                  <span className="text-xs font-bold">{letter.commentsCount}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fun Stories (趣事分享) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-xl font-bold tracking-tight text-on-surface flex items-center gap-1.5">
            <span className="w-1.5 h-5 bg-primary rounded-full inline-block"></span>
            趣事分享
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {funStories.map((story) => {
            if (story.type === 'large') {
              return (
                <div
                  key={story.id}
                  onClick={() => onReadStory(story.id)}
                  className="col-span-1 sm:col-span-2 relative h-64 rounded-3xl overflow-hidden group cursor-pointer shadow-sm border border-outline-variant/15"
                >
                  <img
                    alt="Campus dog story"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    src={story.imageUrl}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/8 w-full h-full"></div>
                  <div className="absolute bottom-0 p-5 text-white">
                    <div className="bg-primary/95 backdrop-blur-md px-3 py-1 rounded-full w-fit mb-3">
                      <span className="text-[10px] font-bold tracking-widest uppercase">{story.tag || '校园纪实'}</span>
                    </div>
                    <h3 className="text-lg font-bold leading-tight drop-shadow-md">
                      {story.title}
                    </h3>
                    <p className="text-xs opacity-90 mt-2 font-medium">
                      {story.description} ({story.clickCount || 0} 点击)
                    </p>
                  </div>
                </div>
              );
            } else if (story.type === 'psy') {
              return (
                <div
                  key={story.id}
                  onClick={() => onReadStory(story.id)}
                  className="bg-secondary-container/40 hover:bg-secondary-container/60 cursor-pointer rounded-3xl p-5 flex flex-col justify-between border border-secondary-container/30 shadow-sm grow"
                >
                  <span className="material-symbols-outlined text-on-secondary-container text-4xl mb-2 font-light">psychology</span>
                  <div className="mt-4">
                    <h3 className="font-bold text-sm text-on-secondary-container">{story.title}</h3>
                    <p className="text-xs text-on-secondary-container/80 mt-2 leading-relaxed font-medium">
                      {story.description}
                    </p>
                    <p className="text-[9px] font-bold tracking-widest text-[#006976] mt-4 uppercase">
                      查看趣事 ({story.clickCount || 0})
                    </p>
                  </div>
                </div>
              );
            } else {
              return (
                <div
                  key={story.id}
                  onClick={() => onReadStory(story.id)}
                  className="bg-surface-container-lowest hover:bg-surface-container-high transition-colors cursor-pointer rounded-3xl p-5 flex flex-col justify-between border-l-4 border-primary border-y border-r border-outline-variant/15 shadow-sm grow"
                >
                  <span className="material-symbols-outlined text-primary text-4xl mb-2 font-light">history_edu</span>
                  <div className="mt-4">
                    <h3 className="font-bold text-sm text-on-surface">{story.title}</h3>
                    <p className="text-xs text-on-surface-variant mt-2 leading-relaxed font-medium">
                      {story.description}
                    </p>
                    <p className="text-[9px] font-bold tracking-widest text-primary mt-4 uppercase">
                      互动评论 ({story.clickCount || 0})
                    </p>
                  </div>
                </div>
              );
            }
          })}
        </div>
      </section>
    </div>
  );
}
