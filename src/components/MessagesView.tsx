import { CheckCheck } from 'lucide-react';
import { Chat } from '../types';

interface MessagesViewProps {
  chats: Chat[];
  onSelectChat: (chat: Chat) => void;
  onClearAllUnread: () => void;
}

export default function MessagesView({ chats, onSelectChat, onClearAllUnread }: MessagesViewProps) {
  const unreadChatsCount = chats.filter((c) => c.unreadCount > 0).length;

  return (
    <div className="space-y-6 pb-10">
      {/* Header Actions */}
      <div className="flex justify-between items-end px-2">
        <div>
          <h2 className="font-headline font-bold text-3xl tracking-tight text-on-surface">私信对话</h2>
          {unreadChatsCount > 0 ? (
            <p className="text-[#a83836] text-sm mt-1 font-semibold">你有 {unreadChatsCount} 条未读消息</p>
          ) : (
            <p className="text-on-surface-variant text-sm mt-1">暂无未读消息</p>
          )}
        </div>
        {unreadChatsCount > 0 && (
          <button
            onClick={onClearAllUnread}
            className="flex items-center gap-1.5 bg-surface-container-high px-4 py-2 rounded-full text-primary font-bold text-xs hover:bg-primary-container hover:text-on-primary-container transition-all cursor-pointer"
          >
            <CheckCheck className="w-4 h-4" />
            全部已读
          </button>
        )}
      </div>

      {/* Message List */}
      <div className="space-y-3">
        {chats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => onSelectChat(chat)}
            className={`p-4 sm:p-5 rounded-3xl flex items-center gap-4 transition-all hover:bg-surface-container-low cursor-pointer group border ${
              chat.unreadCount > 0
                ? 'bg-surface-container-lowest border-primary/10 shadow-sm font-semibold'
                : 'bg-surface-container-low/70 border-transparent text-on-surface-variant'
            }`}
          >
            <div className="relative flex-shrink-0">
              <div className="w-14 h-14 rounded-full overflow-hidden border border-outline-variant/10">
                <img
                  className="w-full h-full object-cover"
                  src={chat.user.avatar}
                  alt={chat.user.name}
                />
              </div>
              {chat.user.isOnline && (
                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-primary border-2 border-surface-container-lowest rounded-full"></span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center mb-1">
                <h3 className={`font-headline font-bold truncate ${chat.unreadCount > 0 ? 'text-on-surface text-base' : 'text-on-surface-variant text-sm'}`}>
                  {chat.user.name}
                </h3>
                <span className={`text-[10px] font-bold font-headline uppercase ${chat.unreadCount > 0 ? 'text-primary' : 'text-outline'}`}>
                  {chat.lastMessageTime}
                </span>
              </div>
              <p className={`text-sm truncate ${chat.unreadCount > 0 ? 'text-on-surface font-semibold' : 'text-[#56615f]'}`}>
                {chat.lastMessageText}
              </p>
            </div>

            <div className="flex flex-col items-end gap-2 shrink-0">
              {chat.unreadCount > 0 && (
                <div className="w-2.5 h-2.5 rounded-full bg-[#006976] shadow-[0_0_8px_rgba(0,105,118,0.5)]"></div>
              )}
            </div>
          </div>
        ))}

        {chats.length === 0 && (
          <div className="text-center py-20">
            <span className="material-symbols-outlined text-outline text-5xl mb-4 font-light">forum</span>
            <h3 className="text-xl font-bold text-on-surface">暂无消息</h3>
            <p className="text-on-surface-variant text-sm mt-1">在这里与失主或拾获者沟通</p>
          </div>
        )}
      </div>
    </div>
  );
}
