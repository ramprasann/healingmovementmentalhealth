import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TopBar, Card } from '../components/ui/CommonUI';

export const NotificationsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { notifications, unreadCount, markNotificationRead, markAllNotificationsRead } = useApp();

  return (
    <div className="min-h-full bg-[#FAF9F6] pb-6">
      <TopBar
        title="Notifications"
        rightAction={
          unreadCount > 0 ? (
            <button
              type="button"
              onClick={markAllNotificationsRead}
              className="flex items-center gap-1 text-xs font-medium text-[#355C50] px-2 py-1.5 rounded-lg hover:bg-[#E5EFE8]/60 cursor-pointer"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>Mark all read</span>
            </button>
          ) : null
        }
      />

      <div className="p-4 space-y-2.5">
        {notifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="w-8 h-8 text-[#527D69]/50 mx-auto mb-2" />
            <p className="text-sm font-medium text-[#20332B]">No notifications</p>
            <p className="text-xs text-[#527D69] mt-1">You’re all caught up.</p>
          </div>
        ) : (
          notifications.map((n) => (
            <Card
              key={n.id}
              onClick={() => {
                markNotificationRead(n.id);
                navigate(n.route);
              }}
              className={n.read ? 'opacity-80' : 'border-[#355C50]/40 bg-[#E5EFE8]/25'}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {!n.read && <span className="w-2 h-2 rounded-full bg-[#355C50]" />}
                    <p className="text-xs font-semibold text-[#20332B]">{n.title}</p>
                  </div>
                  <p className="text-xs text-[#527D69] leading-relaxed">{n.preview}</p>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};
