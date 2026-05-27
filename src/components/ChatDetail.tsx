import React, { useState, useRef, useEffect } from 'react';
import { Send, Image, Camera, MapPin, FolderOpen, Smile, Mic, Video, MoreVertical, ChevronLeft } from 'lucide-react';
import { Chat, Message } from '../types';

interface ChatDetailProps {
  chat: Chat;
  onBack: () => void;
  onSendMessage: (chatId: string, text: string, extra?: Partial<Message>) => void;
}

export default function ChatDetail({ chat, onBack, onSendMessage }: ChatDetailProps) {
  const [inputText, setInputText] = useState('');
  const [showQuickActions, setShowQuickActions] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [chat.messages]);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    onSendMessage(chat.id, inputText);
    setInputText('');
    setShowQuickActions(false);
  };

  const sendSpecialMessage = (type: 'photo' | 'location') => {
    if (type === 'photo') {
      onSendMessage(chat.id, '发送了一张照片', {
        sender: 'me',
        imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1bVVyI_VVggAqkCrnPxUF_bJFi4SDtENYXaLy0Znn8ghkHL_P9xS2zApt9N2LbxuG6_Z3gv1QKSpDU87wHVsDzqxOBz7GDxtVAWuxsOEWNqdau6aVM2CNVCJRG0h6XDVz4ykki-72sR9qDG_RhkjnmFlhQknefeMe7J0eKz2ycGGmJIFa_UpbLgtYSvvJCC-YSceEDiLqk59b3_D8yBTFjCBbpI1nuW-I39o8lPCnMHLR5XvH1rapiVfNR8wD3MbqRXitUQ5B5RkO'
      });
    } else if (type === 'location') {
      onSendMessage(chat.id, '发送了位置信息', {
        sender: 'me',
        locationText: '第一教学楼·A区自习室',
        locationImageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArjeSlWsMz5NjtzmdEvApm4xf8T-vkDbcsglK5qctEUC5P66qwNp6KL5CmQlWGE6--rfyJHYIy83Es5IRAp4VeQmEDxelAHfYK13SMZP1Can3Nle7txGgRxhEeo7G03q2iQtC6fa0MEI54MuASuGonOlIqxCcp27f-ETuKCRtY7B54x9INiZmECjWsofdnKNH8BHOCA92wF4BRs_rVoLVLo0o8c34bs7O_l6GVv9Xfm4lCsuQAVNNDo73d5qJ5DbH91qUOCF7b1dGU'
      });
    }
    setShowQuickActions(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-h-[800px] bg-surface rounded-3xl overflow-hidden border border-outline-variant/20 shadow-md">
      {/* Top Header */}
      <header className="flex items-center justify-between px-4 py-3 bg-[#f6faf8]/95 backdrop-blur-md border-b border-outline-variant/15 select-none text-on-surface">
        <div className="flex items-center gap-2">
          <button
            onClick={onBack}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors active:scale-90"
          >
            <ChevronLeft className="w-5 h-5 text-on-surface" />
          </button>
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <img
                alt="User avatar"
                className="w-10 h-10 rounded-full object-cover border border-outline-variant/10"
                src={chat.user.avatar}
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-primary border border-surface rounded-full"></span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline font-bold text-on-surface leading-tight text-sm">
                {chat.user.name}
              </span>
              <span className="text-[10px] text-primary font-extrabold tracking-wide">
                在线
              </span>
            </div>
          </div>
        </div>
        <div className="flex gap-1.5 text-on-surface-variant">
          <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors">
            <Video className="w-4 h-4" />
          </button>
          <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Messages Canvas */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto px-4 py-6 space-y-4 no-scrollbar"
      >
        <div className="flex justify-center my-1">
          <span className="px-3 py-1 bg-surface-container-low text-on-surface-variant text-[10px] font-bold rounded-full tracking-widest uppercase">
            今天 14:20
          </span>
        </div>

        {chat.messages.map((message) => {
          const isMe = message.sender === 'me';
          return (
            <div
              key={message.id}
              className={`flex gap-3 max-w-[85%] ${isMe ? 'self-end flex-row-reverse ml-auto' : 'items-end'}`}
            >
              {!isMe && (
                <div className="flex-shrink-0 mb-1">
                  <img
                    className="w-8 h-8 rounded-full object-cover"
                    src={chat.user.avatar}
                    alt={chat.user.name}
                  />
                </div>
              )}
              {isMe && (
                <div className="flex-shrink-0 mb-1">
                  <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container font-headline font-semibold text-xs flex items-center justify-center shadow-sm">
                    我
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-1.5 max-w-full">
                {/* Text bubble */}
                {message.text && !message.imageUrl && !message.locationText && (
                  <div
                    className={`p-3.5 rounded-2xl text-sm leading-relaxed ${
                      isMe
                        ? 'bg-primary text-white shadow-md shadow-primary/10 rounded-br-sm'
                        : 'bg-surface-container-lowest text-on-surface shadow-sm rounded-bl-sm border border-outline-variant/10'
                    }`}
                  >
                    <p>{message.text}</p>
                  </div>
                )}

                {/* Photo bubble */}
                {message.imageUrl && (
                  <div className="flex flex-col gap-2">
                    <div className="rounded-2xl overflow-hidden border-4 border-surface-container-lowest shadow-sm">
                      <img
                        className="w-60 h-44 object-cover hover:scale-102 transition-transform duration-300"
                        src={message.imageUrl}
                        alt="Shared detail"
                      />
                    </div>
                    {message.text && message.text !== '发送了一张照片' && (
                      <div className="bg-surface-container-lowest p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm border border-outline-variant/10">
                        <p>{message.text}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Location Map bubble */}
                {message.locationText && message.locationImageUrl && (
                  <div className="flex flex-col gap-2">
                    {message.text && message.text !== '发送了位置信息' && (
                      <div className="bg-primary text-white p-3.5 rounded-2xl text-sm leading-relaxed shadow-md shadow-primary/10">
                        <p>{message.text}</p>
                      </div>
                    )}
                    <div className="w-60 h-36 rounded-2xl overflow-hidden relative shadow-md border-4 border-surface-container-lowest">
                      <img
                        className="w-full h-full object-cover"
                        src={message.locationImageUrl}
                        alt={message.locationText}
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-2 text-white">
                        <p className="text-xs font-bold flex items-center gap-1 leading-tight">
                          <span className="material-symbols-outlined text-xs text-primary-container fill-current">location_on</span>
                          {message.locationText}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <span className="text-[9px] text-outline px-1 text-right mt-0.5 opacity-60">
                  {message.timestamp}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer input area */}
      <footer className="bg-surface-container-lowest border-t border-outline-variant/15 px-3 py-4 space-y-4">
        <form onSubmit={handleSend} className="flex items-center gap-2">
          <button
            type="button"
            className="w-9 h-9 flex items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors shrink-0"
          >
            <Mic className="w-5 h-5" />
          </button>
          <div className="flex-1 bg-surface-container-low rounded-xl px-4 py-2 flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="bg-transparent border-none focus:ring-0 text-sm text-on-surface w-full p-0 placeholder:text-on-surface-variant/50 focus:outline-none"
              placeholder="输入消息..."
              id="chat_message_input"
            />
            <button
              type="button"
              className="w-7 h-7 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors hover:scale-105 shrink-0"
            >
              <Smile className="w-5 h-5/6" />
            </button>
          </div>
          {inputText.trim() ? (
            <button
              type="submit"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-primary text-white hover:bg-primary-dim transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4.5 h-4.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowQuickActions(!showQuickActions)}
              className="w-9 h-9 flex items-center justify-center rounded-full bg-primary text-[#edfcff] hover:bg-primary-dim shadow-md shadow-primary/10 hover:scale-105 active:scale-95 transition-all shrink-0 cursor-pointer"
            >
              <span className={`material-symbols-outlined text-xl transition-transform ${showQuickActions ? 'rotate-45' : ''}`}>add</span>
            </button>
          )}
        </form>

        {/* Quick Actions Drawer panel */}
        {showQuickActions && (
          <div className="grid grid-cols-4 gap-4 px-2 pt-2 border-t border-outline-variant/10 animate-fade-in">
            <button
              onClick={() => sendSpecialMessage('photo')}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <div className="w-12 h-12 bg-surface-container-low hover:bg-primary-container/40 rounded-xl flex items-center justify-center text-primary group-hover:scale-105 transition-all duration-300">
                <Image className="w-5 h-5 text-primary" />
              </div>
              <span className="text-[10px] font-bold text-on-surface-variant group-hover:text-primary">照片</span>
            </button>
            <button
              onClick={() => sendSpecialMessage('photo')}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <div className="w-12 h-12 bg-surface-container-low hover:bg-primary-container/40 rounded-xl flex items-center justify-center text-primary group-hover:scale-105 transition-all duration-300">
                <Camera className="w-5 h-5 text-primary" />
              </div>
              <span className="text-[10px] font-bold text-on-surface-variant group-hover:text-primary">拍摄</span>
            </button>
            <button
              onClick={() => sendSpecialMessage('location')}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <div className="w-12 h-12 bg-surface-container-low hover:bg-primary-container/40 rounded-xl flex items-center justify-center text-primary group-hover:scale-105 transition-all duration-300">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <span className="text-[10px] font-bold text-on-surface-variant group-hover:text-primary">位置</span>
            </button>
            <button
              onClick={() => {
                alert('只支持传送 PDF/DOC 等常见课业文件～');
                setShowQuickActions(false);
              }}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <div className="w-12 h-12 bg-surface-container-low hover:bg-primary-container/40 rounded-xl flex items-center justify-center text-primary group-hover:scale-105 transition-all duration-300">
                <FolderOpen className="w-5 h-5 text-primary" />
              </div>
              <span className="text-[10px] font-bold text-on-surface-variant group-hover:text-primary">文件</span>
            </button>
          </div>
        )}
      </footer>
    </div>
  );
}
