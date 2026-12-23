import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Calendar, HeartHandshake, Sparkles, User, Bell, Smartphone, Maximize2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const HIDE_NAV_PREFIXES = ['/auth', '/book', '/workshop-register', '/forms/fill', '/billing/pay'];

export const MobileShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, unreadCount, showDeviceFrame, setShowDeviceFrame } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const shouldHideNav =
    !isAuthenticated || HIDE_NAV_PREFIXES.some((prefix) => location.pathname.startsWith(prefix));

  const tabs = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Sessions', path: '/sessions', icon: Calendar },
    { label: 'My Care', path: '/care', icon: HeartHandshake },
    { label: 'Wellness', path: '/wellness', icon: Sparkles },
    { label: 'Profile', path: '/profile', icon: User },
  ];

  const isTabActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const appContent = (
    <div className="relative flex flex-col w-full h-full bg-[#F2F6F3] text-[#20332B] overflow-hidden">
      {!shouldHideNav && (
        <header className="shrink-0 bg-[#355C50] text-[#FAF9F6] px-4 h-14 flex items-center justify-between z-30 shadow-xs">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-[#FAF9F6] shrink-0">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.85">
                <path d="M12 3c-2.5 3-4 6-4 9a4 4 0 0 0 8 0c0-3-1.5-6-4-9Z" />
                <path d="M5 14c1.5 3 4 5 7 5s5.5-2 7-5" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-[15px] font-semibold text-[#FAF9F6] tracking-tight">Healing Movement</span>
          </button>
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => navigate('/notifications')}
              aria-label="Notifications"
              className="relative w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
            >
              <Bell className="w-5 h-5 text-[#FAF9F6]" strokeWidth={1.85} />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-amber-400 text-[#20332B] text-[10px] font-bold flex items-center justify-center shadow-xs">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </header>
      )}

      <main className="flex-1 flex flex-col overflow-y-auto overflow-x-hidden no-scrollbar safe-top">
        {children}
      </main>

      {!shouldHideNav && (
        <nav
          aria-label="Primary Navigation"
          className="shrink-0 bg-white border-t border-[#E2E8E4] shadow-[0_-4px_14px_rgba(32,51,43,0.05)] safe-bottom z-30"
        >
          <div className="grid grid-cols-5 h-16 px-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = isTabActive(tab.path);
              return (
                <button
                  key={tab.path}
                  type="button"
                  onClick={() => navigate(tab.path)}
                  className={`relative flex flex-col items-center justify-center gap-1 min-h-[44px] min-w-0 px-0.5 transition-colors cursor-pointer ${
                    active ? 'text-[#355C50]' : 'text-[#6D8278] hover:text-[#355C50]'
                  }`}
                >
                  {active && (
                    <span className="absolute top-0 w-8 h-[2.5px] rounded-b-full bg-[#355C50]" />
                  )}
                  <div
                    className={`flex items-center justify-center w-11 h-7 rounded-full transition-colors ${
                      active ? 'bg-[#E5EFE8]' : 'bg-transparent'
                    }`}
                  >
                    <Icon className="w-[19px] h-[19px]" strokeWidth={active ? 2.25 : 1.75} />
                  </div>
                  <span className={`text-[10.5px] leading-none truncate max-w-full ${active ? 'font-semibold' : 'font-medium'}`}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Device Wrapper Toggle */}
      <div className="hidden md:flex fixed top-4 right-4 z-50">
        <button
          type="button"
          onClick={() => setShowDeviceFrame(!showDeviceFrame)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#E2E8E4] shadow-sm text-xs font-medium text-[#20332B] hover:bg-[#F4F7F5] transition-colors cursor-pointer"
        >
          {showDeviceFrame ? (
            <>
              <Maximize2 className="w-3.5 h-3.5 text-[#355C50]" />
              <span>Full Screen</span>
            </>
          ) : (
            <>
              <Smartphone className="w-3.5 h-3.5 text-[#355C50]" />
              <span>390×844 Preview</span>
            </>
          )}
        </button>
      </div>

      {/* Mobile: always full-screen */}
      <div className="md:hidden w-full h-[100dvh]">{appContent}</div>

      {/* Desktop: 390x844 mobile frame or full-height centered column */}
      <div className="hidden md:flex w-full min-h-screen items-center justify-center bg-[#EAECEF]">
        {showDeviceFrame ? (
          <div className="relative w-[390px] h-[844px] rounded-[40px] border-[8px] border-[#1F2421] shadow-2xl overflow-hidden bg-[#F4F7F5]">
            <div className="h-full">{appContent}</div>
          </div>
        ) : (
          <div className="w-full max-w-md h-screen border-x border-[#E2E8E4] shadow-sm bg-[#F4F7F5]">
            {appContent}
          </div>
        )}
      </div>
    </>
  );
};
