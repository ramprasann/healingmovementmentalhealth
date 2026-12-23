import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { twMerge } from 'tailwind-merge';

export const BrandMark: React.FC<{ size?: 'sm' | 'md' | 'lg' }> = ({ size = 'sm' }) => {
  const dims = size === 'lg' ? 'w-12 h-12' : size === 'md' ? 'w-9 h-9' : 'w-8 h-8';
  return (
    <div className={`${dims} rounded-xl bg-[#355C50] flex items-center justify-center text-[#FAF9F6] shrink-0`}>
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3c-2.5 3-4 6-4 9a4 4 0 0 0 8 0c0-3-1.5-6-4-9Z" />
        <path d="M5 14c1.5 3 4 5 7 5s5.5-2 7-5" strokeLinecap="round" />
      </svg>
    </div>
  );
};

export const TopBar: React.FC<{
  title: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}> = ({ title, onBack, rightAction }) => {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-20 bg-[#355C50] text-[#FAF9F6] px-4 h-14 flex items-center justify-between gap-2 shadow-xs">
      <div className="flex items-center gap-1.5 min-w-0">
        <button
          type="button"
          onClick={onBack ?? (() => navigate(-1))}
          aria-label="Go back"
          className="w-10 h-10 -ml-2 flex items-center justify-center rounded-full hover:bg-white/10 text-[#FAF9F6] shrink-0 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={2} />
        </button>
        <h1 className="text-[15px] font-semibold text-[#FAF9F6] truncate">{title}</h1>
      </div>
      {rightAction && <div className="shrink-0">{rightAction}</div>}
    </header>
  );
};

export const StatusBadge: React.FC<{
  status: string;
  tone?: 'sage' | 'amber' | 'red' | 'neutral';
}> = ({ status, tone = 'sage' }) => {
  const styles = {
    sage: 'bg-[#E5EFE8] text-[#355C50]',
    amber: 'bg-amber-50 text-amber-800 border border-amber-200',
    red: 'bg-red-50 text-red-700 border border-red-200',
    neutral: 'bg-stone-100 text-stone-700',
  }[tone];

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${styles}`}>
      {status}
    </span>
  );
};

export const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}> = ({ children, className = '', onClick }) => {
  const base = 'bg-white rounded-2xl border border-[#E2E8E4] shadow-[0_1px_3px_rgba(32,51,43,0.04)] p-4';
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={twMerge(
          base,
          'w-full text-left hover:border-[#527D69]/50 active:scale-[0.99] transition-all cursor-pointer',
          className
        )}
      >
        {children}
      </button>
    );
  }
  return <div className={twMerge(base, className)}>{children}</div>;
};
