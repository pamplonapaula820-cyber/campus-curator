import React, { useState, useRef } from 'react';
import { HelpCircle, Sparkles, MapPin, CheckCircle, Notebook, ClipboardList, Camera, Upload, X, Trash2, Check, Image as ImageIcon } from 'lucide-react';
import { LostFoundItem } from '../types';

interface PostViewProps {
  onPublish: (item: Omit<LostFoundItem, 'id' | 'time'>) => void;
  currentUser: {
    displayName: string;
    avatar: string;
    major: string;
  };
}

export default function PostView({ onPublish, currentUser }: PostViewProps) {
  const [type, setType] = useState<'found' | 'lost'>('found');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('电子产品');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [agreeDisplayContact, setAgreeDisplayContact] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<string[]>([]); // 【问题10修复】初始为空，不预填默认图
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = ['电子产品', '证件/卡片', '书本/文具', '钥匙', '生活用品', '其他'];

  const PRESET_COMMONS = [
    { name: '饭卡/证件', url: 'https://images.unsplash.com/photo-1627252874430-c114e99d6cbf?auto=format&fit=crop&q=80&w=400' },
    { name: '无线耳机', url: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=400' },
    { name: '钥匙扣挂坠', url: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&q=80&w=400' },
    { name: '智能手机', url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=400' },
    { name: '专业书籍', url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400' },
    { name: '晴雨双用伞', url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=400' }
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('请输入物品标题！');
      return;
    }
    if (!location.trim()) {
      alert('请输入发现或遗失地点！');
      return;
    }
    if (!description.trim()) {
      alert('请填写详细描述，以便核对物品信息！');
      return;
    }
    if (agreeDisplayContact && (!contactName.trim() || !contactPhone.trim())) {
      alert('请填写联系人名字和微信号/手机号！');
      return;
    }

    onPublish({
      type,
      title,
      category,
      location,
      description,
      contactName,
      contactPhone,
      agreeDisplayContact,
      imageUrls: uploadedImages,
      authorName: currentUser.displayName,
      authorAvatar: currentUser.avatar,
      authorMajor: currentUser.major,
      verified: true,
      points: 20
    });

    // 【问题10修复】重置所有表单字段，图片清空而非保留默认图
    setTitle('');
    setLocation('');
    setDescription('');
    setContactName('');
    setContactPhone('');
    setAgreeDisplayContact(false);
    setUploadedImages([]);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files) as File[];
      processFiles(filesArray);
    }
  };

  const processFiles = (files: File[]) => {
    const validImageFiles = files.filter(f => f.type.startsWith('image/'));
    if (validImageFiles.length === 0) {
      alert('请选择有效的图片文件！');
      return;
    }

    validImageFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          const res = reader.result;
          setUploadedImages((prev) => {
            if (prev.length >= 3) {
              alert('最多可添加3张图片！');
              return prev;
            }
            return [...prev, res];
          });
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      const filesArray = Array.from(e.dataTransfer.files) as File[];
      processFiles(filesArray);
    }
  };

  const removeImage = (index: number) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const selectPreset = (url: string) => {
    setUploadedImages((prev) => {
      if (prev.includes(url)) {
        return prev.filter(u => u !== url);
      }
      if (prev.length >= 3) {
        alert('最多只能选择3张照片哦！');
        return prev;
      }
      return [...prev, url];
    });
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Top action block info */}
      <section className="flex items-center justify-between px-2">
        <h2 className="text-xl font-bold tracking-tight text-on-surface flex items-center gap-1.5">
          <ClipboardList className="text-primary w-5 h-5" /> 发布新数据
        </h2>
        <button
          className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-surface-container-high transition-colors text-primary"
          title="使用帮助"
          onClick={() => alert('请正确填写对应失物招领项：捡到物品选择“捡到物品”，丢东西选择“丢失物品”')}
        >
          <HelpCircle className="w-5 h-5 focus:outline-none" />
        </button>
      </section>

      {/* Hero Selection: Found vs Lost */}
      <section className="grid grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => setType('found')}
          className={`group relative overflow-hidden p-6 rounded-3xl cursor-pointer text-left transition-all ${
            type === 'found'
              ? 'bg-primary text-on-primary shadow-xl shadow-primary/20 scale-102'
              : 'bg-surface-container-lowest text-on-surface border border-outline-variant/15 hover:border-primary/20 shadow-sm'
          }`}
        >
          <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-8xl fill-current">check_circle</span>
          </div>
          <span className="material-symbols-outlined text-3xl mb-2 block font-light">search_check</span>
          <h3 className="font-headline font-bold text-lg">捡到物品</h3>
          <p className="text-xs opacity-80 mt-1">我发现了一个失物</p>
        </button>

        <button
          type="button"
          onClick={() => setType('lost')}
          className={`group relative overflow-hidden p-6 rounded-3xl cursor-pointer text-left transition-all ${
            type === 'lost'
              ? 'bg-[#a83836] text-white shadow-xl shadow-red-900/10 scale-102'
              : 'bg-surface-container-lowest text-on-surface border border-outline-variant/15 hover:border-[#a83836]/20 shadow-sm'
          }`}
        >
          <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-8xl">error</span>
          </div>
          <span className="material-symbols-outlined text-3xl mb-2 block font-light text-primary group-hover:text-white">sentiment_dissatisfied</span>
          <h3 className="font-headline font-bold text-lg">丢失物品</h3>
          <p className="text-xs opacity-80 mt-1 text-on-surface-variant group-hover:text-red-100">我弄丢了我的东西</p>
        </button>
      </section>

      {/* Photo Upload Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="font-headline font-bold text-lg flex items-center gap-1.5 text-on-surface">
            <Camera className="w-5 h-5 text-primary" /> 上传物体照片
          </h3>
          <span className="text-[10px] font-extrabold text-primary tracking-widest uppercase opacity-80">
            支持拖拽/点击上传 · 最多3张
          </span>
        </div>

        {/* Drag and Drop Zone Container */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative rounded-3xl border-2 border-dashed p-6 text-center transition-all cursor-pointer flex flex-col items-center justify-center min-h-[140px] ${
            isDragging
              ? 'border-primary bg-primary/5 scale-[1.01]'
              : 'border-outline-variant bg-surface-container-low hover:bg-surface-container-high'
          }`}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageChange}
            accept="image/*"
            multiple
            className="hidden"
          />
          <Upload className="w-10 h-10 text-primary opacity-80 mb-2 animate-pulse" />
          <p className="text-xs font-bold text-on-surface animate-fade-in">
            拖拽图片到这里，或者 <span className="text-primary underline">点击选择图片</span>
          </p>
          <p className="text-[10px] text-on-surface-variant mt-1.5 font-medium">
            支持 JPG、PNG、HEIC等常用图片格式
          </p>
        </div>

        {/* Selected Previews Grid */}
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2].map((index) => {
            const img = uploadedImages[index];
            if (img) {
              return (
                <div key={index} className="aspect-square rounded-2xl overflow-hidden bg-surface-container-highest relative group border border-outline-variant/10 shadow-sm">
                  <img
                    className="w-full h-full object-cover"
                    src={img}
                    alt={`uploaded-item-${index}`}
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeImage(index);
                    }}
                    className="absolute top-1.5 right-1.5 bg-black/60 hover:bg-red-600 text-white rounded-full p-1.5 hover:scale-105 transition-all cursor-pointer shadow"
                    title="移除图片"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                  <div className="absolute bottom-1 bg-black/40 text-[9px] text-white px-2 py-0.5 rounded-full left-1">
                    图 {index + 1}
                  </div>
                </div>
              );
            } else {
              return (
                <div
                  key={index}
                  onClick={() => fileInputRef.current?.click()}
                  className="aspect-square rounded-2xl bg-surface-container-low border border-dashed border-outline-variant flex flex-col items-center justify-center opacity-60 hover:opacity-100 hover:bg-surface-container-high transition-all cursor-pointer"
                >
                  <ImageIcon className="w-6 h-6 text-outline-variant mb-1" />
                  <span className="text-[9px] font-black text-on-surface-variant">添加图 {index + 1}</span>
                </div>
              );
            }
          })}
        </div>

        {/* Quick Selection Presets */}
        <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-4 space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-on-surface">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>没有实拍照片？快捷选用校园高频遗失物样图：</span>
          </div>
          <div className="grid grid-cols-6 gap-2">
            {PRESET_COMMONS.map((preset) => {
              const isSelected = uploadedImages.includes(preset.url);
              return (
                <button
                  type="button"
                  key={preset.name}
                  onClick={(e) => {
                    e.stopPropagation();
                    selectPreset(preset.url);
                  }}
                  className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-primary ring-2 ring-primary-container scale-102 font-bold'
                      : 'border-slate-200 hover:border-slate-300 hover:scale-102'
                  }`}
                  title={preset.name}
                >
                  <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-black/60 text-[9px] text-white py-0.5 text-center truncate">
                    {preset.name}
                  </div>
                  {isSelected && (
                    <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-primary text-on-primary flex items-center justify-center shadow">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-[11px] text-on-surface-variant leading-relaxed px-1 font-medium select-none">
          提示：真实的物品特写能让失主更快、更准地认领。若非本人物品建议保护敏感字段（如隐藏学生证学号等细节）。
        </p>
      </section>

      {/* Form Details */}
      <form onSubmit={handleFormSubmit} className="space-y-6">
        <div className="bg-surface-container-low rounded-3xl p-6 space-y-6 border border-outline-variant/10">
          {/* Title */}
          <div className="space-y-2">
            <label className="text-xs font-bold tracking-widest uppercase text-on-surface-variant px-1 block">
              物品标题
            </label>
            <input
              className="w-full bg-surface-container-lowest border-none rounded-xl p-4 text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-2 focus:ring-primary-container transition-all shadow-sm text-sm"
              placeholder="例如：在图书馆捡到棕色钱包"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              id="post_title_input"
            />
          </div>

          {/* Category Chips */}
          <div className="space-y-3">
            <label className="text-xs font-bold tracking-widest uppercase text-on-surface-variant px-1 block font-headline">
              物品类别
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold shadow-sm transition-all cursor-pointer ${
                    category === cat
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <label className="text-xs font-bold tracking-widest uppercase text-on-surface-variant px-1 block font-headline">
              {type === 'found' ? '发现地点' : '遗失地点'}
            </label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary opacity-60 w-5 h-5" />
              <input
                className="w-full bg-surface-container-lowest border-none rounded-xl p-4 pl-12 text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-2 focus:ring-primary-container transition-all shadow-sm text-sm"
                placeholder={type === 'found' ? '请描述具体位置（如：图书馆二楼B区203号座）' : '请描述大致遗失位置（如：西区公操或第一教学楼）'}
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                id="post_location_input"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-xs font-bold tracking-widest uppercase text-on-surface-variant px-1 block font-headline">
              详细描述
            </label>
            <textarea
              className="w-full bg-surface-container-lowest border-none rounded-xl p-4 text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-2 focus:ring-primary-container transition-all resize-none shadow-sm text-sm"
              placeholder="描述一下物品的特征，如品牌、颜色、破损情况、挂牌、细节细节等..."
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              id="post_desc_textarea"
            />
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-secondary-container/30 rounded-3xl p-6 space-y-4 border border-secondary-container/20">
          <div className="flex items-center gap-3 mb-2">
            <span className="material-symbols-outlined text-primary fill-current">contact_mail</span>
            <h3 className="font-headline font-bold text-lg text-on-secondary-container">联系方式</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase ml-1">联系人姓名</span>
              <input
                className="w-full bg-white border-none rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-primary text-sm shadow-sm"
                placeholder="您的称呼（如张同学、李学长）"
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                id="post_contact_name_input"
              />
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-on-surface-variant uppercase ml-1">微信号/手机号</span>
              <input
                className="w-full bg-white border-none rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-primary text-sm shadow-sm"
                placeholder="方便他人联系确细节认"
                type="text"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                id="post_contact_phone_input"
              />
            </div>
          </div>
          <div className="flex items-center gap-2 px-1 pt-2">
            <input
              type="checkbox"
              id="privacy"
              checked={agreeDisplayContact}
              onChange={(e) => setAgreeDisplayContact(e.target.checked)}
              className="rounded border-outline-variant text-primary focus:ring-primary h-4 w-4 cursor-pointer"
            />
            <label className="text-xs text-on-surface-variant select-none cursor-pointer" htmlFor="privacy">
              我同意展示联系方式以便失主与我取得联系
            </label>
          </div>
        </div>

        {/* Submit Button Container */}
        <div className="pt-4 pb-8 flex flex-col gap-3">
          <button
            type="submit"
            className="w-full bg-primary text-on-primary py-4 rounded-full font-headline font-bold text-base shadow-lg shadow-primary/25 hover:scale-[1.01] hover:bg-primary-dim active:scale-95 transition-all text-center cursor-pointer"
            id="publish_submit_btn"
          >
            确认发布信息
          </button>
          <p className="text-center text-[11px] text-on-surface-variant opacity-70">
            发布即代表您同意《校园拾遗平台用户服务协议》
          </p>
        </div>
      </form>
    </div>
  );
}
