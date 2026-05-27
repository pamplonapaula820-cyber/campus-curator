import { useState } from 'react';
import { ArrowLeft, Share2, MoreVertical, MapPin, ShieldAlert, BadgeCheck, MessageSquare, Handshake, Heart, Clock } from 'lucide-react';
import { LostFoundItem } from '../types';

interface ItemDetailViewProps {
  item: LostFoundItem;
  onBack: () => void;
  onInitiateContact: (username: string, itemName: string) => void;
  onMarkAsReturned: (id: string) => void;
}

export default function ItemDetailView({
  item,
  onBack,
  onInitiateContact,
  onMarkAsReturned,
}: ItemDetailViewProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Other related suggestions listed at the bottom of Screen 3
  const relatedItems = [
    {
      title: '红色 Beats 耳机',
      time: '30分钟前',
      location: '草坪运动场',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBBoR5XS7kLAeGpXJj9SNkH1_Z51pcbehHjJpUGjZ2eZdHWowqMXek8wE7OMqk6IyYyKHE5N1NFqIbBODZP4gQWxsQLcWpFTTFWLL-IroxsMrwUTOSQa4efBHu1iia5mtU8LGvcV8EAt4DxZ1Lzk-gjEEAc5tuhwxFOOgFHjKx9jEIVO5nEriIeIGzRyMcXckUu1wWWPYE9geY6eEEDPPPDHDRPNu72OMNH23rQkpy8YQ4BEKXEY7GutXS8P-phBKz8QUkAM0xl3A38'
    },
    {
      title: '黑色卡包及钥匙',
      time: '1小时前',
      location: '第一教学楼',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2QfuC5-pU8MUYrCJ99k-VQGQlWEGIs1Q8VK5rCrALBjfZrVgUOHsTLRIk_IdRM-1vK05sWbOVjCltK-0ycHf0MX-SPdxJ-1wwqphNsoCBnxrrmdlt3TdWN1fSJlpGsAvYKuHYYZFQUFsBoOzv-oCxCEx-MpEKAQLfN93BxT4OcGjIidFX5AvhGLFNNTKU1ghXDXsPaCpzi3wsFB-GcKj_-Mt_IunJrg5GdghDSAo6jShJA0-0PK62LFJG4L_MgXm6CCe_1hBKmQ0-'
    },
    {
      title: '米色皮带手表',
      time: '5小时前',
      location: '西区食堂',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuABN5zxeCKhVgKsqhrjg5zGWxjisI1rDhCOQtiNn-YCDWoOsJaI1COrKTX4H0hdnJDZzkxo986BSnKW0wQ4vFPaLhLpEXCBLWg9XDzGVFBcXvCAfTod0Wk1qcRxEX3OTweuYvlloQd1-VXIgITT4r-AFfPPAbEmhg5AboJ-t6iS52R0K9AcsyMBRQXafkPA0GmeTv9tVNj9IczF420-Ed6MuzKIs_7P4wy8F2viYeztuBsH5DcAxSTG0XHhOfuvPiKUcM6-2_nMwH7I'
    }
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header Navigation */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#f6faf8]/90 backdrop-blur-xl border-b border-[#006976]/5 shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 max-w-screen-xl mx-auto h-16">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors text-primary active:scale-95"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-primary font-extrabold italic text-xl tracking-tight font-headline">
              Campus Curator
            </h1>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => alert('已生成物品分享卡片，可直接发送到班级群～')}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors text-primary"
            >
              <Share2 className="w-4.5 h-4.5" />
            </button>
            <button
              onClick={() => alert('快速操作：举报不良信息/声明归还/屏蔽发布者')}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors text-primary"
            >
              <MoreVertical className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Grid detail container */}
      <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Hero Image & Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative group">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-md border border-outline-variant/10">
              <img
                src={item.imageUrls[activeImageIndex]}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-101"
              />
            </div>

            {/* Floating Glass tag */}
            <div className="absolute top-6 left-6">
              <span className={`backdrop-blur-md px-5 py-2.5 rounded-full font-bold tracking-widest text-sm shadow-md flex items-center gap-2 border border-white/25 ${
                item.type === 'lost'
                  ? 'bg-red-500/80 text-white'
                  : 'bg-primary/8 cluster bg-primary-container/80 text-on-primary-container'
              }`}>
                <span className="material-symbols-outlined text-sm font-light">
                  {item.type === 'lost' ? 'error' : 'check_circle'}
                </span>
                {item.type === 'lost' ? '待寻回 (LOST)' : '已拾获 (FOUND)'}
              </span>
            </div>
          </div>

          {/* Thumbnail Strip Grid */}
          <div className="grid grid-cols-4 gap-3">
            {item.imageUrls.map((url, index) => (
              <div
                key={index}
                onClick={() => setActiveImageIndex(index)}
                className={`aspect-square rounded-2xl overflow-hidden cursor-pointer transition-all ${
                  activeImageIndex === index
                    ? 'ring-4 ring-primary ring-offset-2 scale-98 shadow-md'
                    : 'hover:opacity-85 border border-outline-variant/10'
                }`}
              >
                <img src={url} alt={`Detail ${index}`} className="w-full h-full object-cover" />
              </div>
            ))}
            <div
              onClick={() => alert('请在私信页面拍照发送给对方核算细节哦！')}
              className="aspect-square rounded-2xl overflow-hidden cursor-pointer hover:bg-surface-container-high transition-colors flex flex-col items-center justify-center bg-surface-container-low border border-dashed border-outline-variant text-outline"
            >
              <span className="material-symbols-outlined text-xl">add_a_photo</span>
              <span className="text-[9px] font-bold mt-1 scale-90">提供细节</span>
            </div>
          </div>
        </div>

        {/* Right Column: Key description & actions */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-3xl shadow-sm border border-outline-variant/10 space-y-6">
            <div className="flex justify-between items-start gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface leading-tight">
                  {item.title}
                </h2>
                <p className="text-on-surface-variant text-xs mt-2 flex items-center gap-1 font-headline">
                  <Clock className="w-3.5 h-3.5" /> 发布于 {item.time ? item.time : '刚刚'}
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <span className="bg-surface-container-high px-4 py-1.5 rounded-full text-xs font-bold text-on-surface-variant tracking-wider uppercase">
                {item.category}
              </span>
              {item.type === 'lost' && (
                <span className="bg-[#a83836]/10 px-4 py-1.5 rounded-full text-xs font-bold text-[#a83836] tracking-wider uppercase">
                  高价值
                </span>
              )}
            </div>

            <div className="space-y-6 pt-4 border-t border-surface-container-low">
              <section className="space-y-2">
                <h3 className="text-xs font-extrabold text-primary uppercase tracking-widest font-headline">
                  详细描述
                </h3>
                <p className="text-on-surface-variant leading-relaxed text-sm font-medium">
                  {item.description}
                </p>
              </section>

              {/* Discovery location panel */}
              <section className="bg-surface-container-low p-5 rounded-2xl border border-outline-variant/5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary-container/30 flex items-center justify-center text-primary shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold text-on-surface uppercase tracking-wider font-headline">
                      {item.type === 'lost' ? '遗失地点' : '发现地点'}
                    </h3>
                    <p className="text-on-surface-variant text-sm font-bold mt-0.5">
                      {item.location}
                    </p>
                  </div>
                </div>
                {/* Campus map mockup */}
                <div className="w-full h-40 rounded-2xl overflow-hidden bg-surface-container-highest border border-outline-variant/10 shadow-inner">
                  <img
                    alt="Campus map context pointer"
                    className="w-full h-full object-cover opacity-80"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCr3hFH8IqGueGp3qrm6tQInvidkvwWh4hAfUyRr65tB7tDqjYwJoNMLinAyMiUBqy-vfZxeTKC4852pAXOIwjIDp7jyPEc8au73CH-yGubcYENXGvNTfd9V1K7RZpUYLKgs7fBB9MffJXyzvxqjrjQDkRmwZi5mMi3gMFEPp-0ZSV30JzoAnPaeGok1WvXquFcEasXrjdz_3XVqNrZmfCP61DxRXVViCubltDjN-LjF0oW1tOEXno8oCiM90R6cBj-CyDgHo3I6dTP"
                  />
                </div>
              </section>

              {/* Publisher User Info panel card */}
              <section className="flex items-center gap-4 p-4 rounded-2xl border border-outline-variant/10">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-secondary-container shrink-0 border border-outline-variant/10">
                  <img
                    src={item.authorAvatar}
                    className="w-full h-full object-cover"
                    alt={item.authorName}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-bold text-outline uppercase tracking-widest font-headline">发布人</p>
                  <p className="font-bold text-on-surface truncate text-sm">
                    {item.authorName} {item.authorMajor ? `(${item.authorMajor})` : ''}
                  </p>
                </div>
                <div className="w-9 h-9 rounded-full bg-secondary-container flex items-center justify-center text-primary shrink-0" title="信用核准">
                  <BadgeCheck className="w-5 h-5 text-primary fill-current text-secondary-container" />
                </div>
              </section>
            </div>

            {/* Direct interactive triggers */}
            <div className="mt-8 flex flex-col gap-3">
              {item.type === 'lost' ? (
                <button
                  onClick={() => onMarkAsReturned(item.id)}
                  className="w-full py-4 bg-primary text-on-primary rounded-full font-headline font-semibold text-base flex items-center justify-center gap-2 shadow-md shadow-primary/20 hover:bg-primary-dim transition-all active:scale-98 cursor-pointer"
                  id="returned_mark_btn"
                >
                  <Handshake className="w-5 h-5 shrink-0" />
                  我捡到了此物品
                </button>
              ) : (
                <button
                  onClick={() => onMarkAsReturned(item.id)}
                  className="w-full py-4 bg-primary text-on-primary rounded-full font-headline font-semibold text-base flex items-center justify-center gap-2 shadow-md shadow-primary/20 hover:bg-primary-dim transition-all active:scale-98 cursor-pointer"
                  id="claim_mark_btn"
                >
                  <Handshake className="w-5 h-5 shrink-0" />
                  这是我的，申请认领
                </button>
              )}
              <button
                onClick={() => onInitiateContact(item.authorUsername || item.authorName, item.title)}
                className="w-full py-3.5 bg-[#cce8e4] text-[#2b4441] rounded-full font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#bedad6] transition-all cursor-pointer"
                id="initiate_chat_btn"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                联系发布人
              </button>
            </div>
          </div>

          {/* Safety Warning container */}
          <div className="bg-error-container/10 p-5 rounded-2xl border border-error-container/20 flex gap-3 text-sm">
            <ShieldAlert className="w-5 h-5 text-on-error-container shrink-0" />
            <div className="space-y-1">
              <p className="font-bold text-[#6e0a12] text-xs">安全提示</p>
              <p className="text-on-error-container text-xs leading-relaxed font-semibold">
                线下归还/认领物品时，建议选择校内公共区域并邀请同学一同前往。请勿在未核查确认实物前支付任何“邮费”或“酬谢币”。
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Near relative items list */}
      <section className="mt-12 pt-8 border-t border-outline-variant/10">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-on-surface">
          <span className="w-1.5 h-6 bg-primary rounded-full inline-block"></span>
          附近其他遗失物品
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedItems.map((rel, key) => (
            <div
              key={key}
              onClick={() => {
                alert(`查看附近的: ${rel.title}`);
              }}
              className="bg-surface-container-lowest p-4 rounded-3xl shadow-sm hover:shadow-md hover:scale-101 transition-all cursor-pointer border border-outline-variant/10 group"
            >
              <div className="aspect-video rounded-2xl overflow-hidden mb-4 border border-outline-variant/5">
                <img
                  src={rel.imageUrl}
                  alt={rel.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                />
              </div>
              <span className="text-[9px] font-bold text-primary uppercase tracking-widest mb-1.5 block">
                LOST · {rel.time}
              </span>
              <h4 className="font-bold text-on-surface mb-1 text-sm group-hover:text-primary transition-colors">
                {rel.title}
              </h4>
              <p className="text-xs text-on-surface-variant flex items-center gap-0.5">
                <MapPin className="w-3.5 h-3.5 text-outline shrink-0" /> {rel.location}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
