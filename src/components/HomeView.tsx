import { useState } from 'react';
import { Search, SlidersHorizontal, MapPin, Clock, ArrowRight } from 'lucide-react';
import { LostFoundItem } from '../types';

interface HomeViewProps {
  items: LostFoundItem[];
  onSelectItem: (item: LostFoundItem) => void;
  onNavigateToPost: () => void;
  onOpenQuickClaim: (itemName: string, location: string, authorUsername?: string) => void;
  onRequestChat: (username: string) => void;
}

export default function HomeView({
  items,
  onSelectItem,
  onNavigateToPost,
  onOpenQuickClaim,
  onRequestChat,
}: HomeViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部物品');

  // 【问题13修复】分类与 data.ts 和 PostView 保持一致
  const categories = ['全部物品', '电子产品', '证件/卡片', '书本/文具', '钥匙', '生活用品', '办公用品', '其他'];

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === '全部物品' || item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Split featured items and others
  const largeItems = filteredItems.filter(item => item.id === 'item-backpack' || item.id === 'item-macbook');
  const mediumItems = filteredItems.filter(item => item.id === 'item-iphone');
  const smallItems = filteredItems.filter(item => item.id !== 'item-backpack' && item.id !== 'item-macbook' && item.id !== 'item-iphone');

  return (
    <div className="space-y-8 pb-10">
      {/* Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
        <div className="md:col-span-7">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 rounded-full border border-emerald-200/60 shadow-xs mb-3 text-[11px] font-bold" id="campus_author_badge">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
            <span>作者标识：zjm：250130</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-4 text-on-surface">
            找回你的<span className="text-primary italic font-black">回忆</span>
          </h2>
          <p className="text-on-surface-variant text-base leading-relaxed max-w-md">
            失物招领中心，帮助每一件遗落的物品找到回家的路。
          </p>
        </div>
        <div className="md:col-span-12 lg:col-span-5 bg-gradient-to-br from-primary-container to-secondary-container p-6 rounded-3xl relative overflow-hidden group shadow-md border border-primary-container/10">
          <div className="relative z-10">
            <span className="bg-[#006976] text-[#edfcff] px-4 py-1 rounded-full text-xs font-bold tracking-widest mb-4 inline-block uppercase">快讯</span>
            <h3 className="text-xl font-bold text-on-primary-container mb-2">刚拾获: 索尼耳机</h3>
            <p className="text-on-primary-container/80 text-sm mb-4 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">location_on</span> 地点: 图书馆三楼 C区
            </p>
            <button
              onClick={() => onOpenQuickClaim('索尼耳机', '图书馆三楼 C区')}
              className="bg-primary text-on-primary hover:bg-primary-dim active:scale-95 transition-all duration-200 px-6 py-2 rounded-full text-sm font-bold shadow-sm"
              id="claim_earphones_btn"
            >
              认领
            </button>
          </div>
          <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700"></div>
        </div>
      </section>

      {/* Search & Filters */}
      <div className="space-y-4">
        <div className="relative">
          <input
            className="w-full bg-surface-container-highest border-none rounded-2xl pl-12 pr-6 py-4 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-outline text-base"
            placeholder="搜索失物或招领..."
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="home_search_input"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary w-5 h-5" />
        </div>

        {/* Category Chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide no-scrollbar -mx-2 px-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-primary text-on-primary shadow-sm shadow-primary/20'
                  : 'bg-surface-container-high text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container font-medium'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Bento Grid Feed */}
      <div className="space-y-6">
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-surface-container-low rounded-3xl p-8" id="empty_feed_state">
            <span className="material-symbols-outlined text-outline text-5xl mb-3">inbox</span>
            <p className="text-on-surface-variant font-medium">暂时没有找到相关的失物或招领</p>
            <button
              onClick={onNavigateToPost}
              className="mt-4 px-6 py-2.5 bg-primary text-white font-bold rounded-full text-sm hover:scale-105 active:scale-95 transition-all"
            >
              去发布一个信息
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* LARGE FEEDS / FRONT ROW */}
            {largeItems.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="md:col-span-6 lg:col-span-8 bg-surface-container-lowest rounded-3xl overflow-hidden group hover:shadow-xl transition-all duration-500 cursor-pointer border border-outline-variant/10 flex flex-col justify-between"
              >
                <div className="relative h-72 sm:h-80 md:h-[340px] overflow-hidden">
                  <img
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                    src={item.imageUrls[0]}
                    alt={item.title}
                  />
                  <div className="absolute top-4 left-4 bg-primary-container/90 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm border border-white/20">
                    <span className="text-on-primary-container text-xs font-bold font-label tracking-widest uppercase">
                      {item.type === 'found' ? '已拾获' : '寻找中'}
                    </span>
                  </div>
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-on-surface mb-1 group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-on-surface-variant text-xs flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {item.time}
                        </p>
                      </div>
                      <span className="bg-surface-container-low text-primary px-3 py-1 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap">
                        {item.category}
                      </span>
                    </div>
                    <p className="text-on-surface-variant text-sm leading-relaxed mb-6 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-surface-container-high">
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full border-2 border-surface-container-lowest bg-surface-container-highest overflow-hidden">
                        <img
                          className="w-full h-full object-cover"
                          src={item.authorAvatar}
                          alt={item.authorName}
                        />
                      </div>
                      {item.extraAvatars && item.extraAvatars.map((av, index) => (
                        <div key={index} className="w-8 h-8 rounded-full border-2 border-surface-container-lowest bg-surface-container-highest overflow-hidden">
                          <img className="w-full h-full object-cover" src={av} alt="participant" />
                        </div>
                      ))}
                      <div className="w-8 h-8 rounded-full border-2 border-surface-container-lowest bg-primary text-[10px] text-white flex items-center justify-center font-bold">
                        +{Math.floor(Math.random() * 8) + 3}
                      </div>
                    </div>
                    <button className="text-primary font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                      查看详情 <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* MEDIUM FEEDS */}
            {mediumItems.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectItem(item)}
                className="md:col-span-6 lg:col-span-4 bg-surface-container-lowest rounded-3xl overflow-hidden group hover:shadow-xl transition-all duration-500 flex flex-col cursor-pointer border border-outline-variant/10"
              >
                <div className="relative h-60 sm:h-64 overflow-hidden">
                  <img
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
                    src={item.imageUrls[0]}
                    alt={item.title}
                  />
                  <div className="absolute top-4 left-4 bg-[#fa746f]/90 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm border border-white/20">
                    <span className="text-[#6e0a12] text-xs font-bold font-label tracking-widest uppercase">
                      寻找中
                    </span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-on-surface mb-1 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-on-surface-variant text-xs mb-3 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {item.time}
                    </p>
                    <p className="text-on-surface-variant text-sm leading-relaxed mb-6 line-clamp-3">
                      {item.description}
                    </p>
                  </div>
                  <button className="w-full py-3 bg-surface-container-low hover:bg-secondary-container hover:text-on-secondary-container text-on-surface font-bold text-xs rounded-xl transition-all">
                    提供线索
                  </button>
                </div>
              </div>
            ))}

            {/* QUICK SMALL FEEDS */}
            {smallItems.length > 0 && (
              <div className="md:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
                {smallItems.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => onSelectItem(item)}
                    className="flex gap-4 p-4 bg-surface-container-low hover:bg-surface-container-high transition-colors rounded-2xl cursor-pointer border border-outline-variant/5 group"
                  >
                    <div className="w-18 h-18 rounded-xl overflow-hidden flex-shrink-0">
                      <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        src={item.imageUrls[0]}
                        alt={item.title}
                      />
                    </div>
                    <div className="flex flex-col justify-center min-w-0 flex-1">
                      <span className={`text-[9px] font-bold tracking-widest uppercase mb-0.5 ${item.type === 'found' ? 'text-primary' : 'text-[#a83836]'}`}>
                        {item.type === 'found' ? '已拾获' : '寻找中'}
                      </span>
                      <h4 className="font-bold text-on-surface text-sm truncate group-hover:text-primary transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-on-surface-variant mt-1 truncate flex items-center gap-0.5">
                        <MapPin className="w-3 h-3 text-outline shrink-0" /> {item.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
