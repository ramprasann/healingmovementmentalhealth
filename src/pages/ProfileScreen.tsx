import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  CreditCard,
  FileText,
  Phone,
  Mail,
  AlertTriangle,
  LogOut,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROVIDER_PROFILE } from '../data/mockData';
import { Card } from '../components/ui/CommonUI';

export const ProfileScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout, insurance } = useApp();
  const [contactSent, setContactSent] = useState(false);
  const [contactMsg, setContactMsg] = useState('');
  const [contactAck, setContactAck] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/auth/welcome', { replace: true });
  };

  return (
    <div className="min-h-full bg-[#F2F6F3] pb-8 animate-fade-in">
      <div className="bg-[#FAF9F6] border-b border-[#DCE6DF] px-4 py-3">
        <h1 className="text-lg font-semibold text-[#20332B]">Profile &amp; Support</h1>
      </div>

      <div className="px-3.5 pt-3.5 space-y-4">
      <Card className="flex items-center gap-3 p-3.5 bg-[#E5EFE8]/55 border-[#C9DED1]">
        <div className="w-12 h-12 rounded-full bg-[#355C50] text-[#FAF9F6] font-semibold flex items-center justify-center shrink-0">
          {user?.firstName?.[0] ?? 'S'}
          {user?.lastName?.[0] ?? 'J'}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#20332B] truncate">
            {user?.firstName} {user?.lastName}
          </p>
          <p className="text-xs text-[#527D69] truncate">{user?.email}</p>
        </div>
      </Card>

      {/* Native Grouped Settings List */}
      <div className="bg-white rounded-2xl border border-[#E2E8E4] shadow-[0_1px_3px_rgba(32,51,43,0.04)] divide-y divide-[#E2E8E4] overflow-hidden">
        <button
          type="button"
          onClick={() => navigate('/insurance')}
          className="w-full p-3.5 flex items-center justify-between text-left hover:bg-[#F7FAF8] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-200/80 flex items-center justify-center text-teal-800 shrink-0">
              <ShieldCheck className="w-4 h-4" strokeWidth={1.85} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#20332B]">Insurance</p>
              <p className="text-[11px] text-[#527D69] truncate">
                {insurance.provider || 'Not submitted'} · {insurance.status}
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#527D69] shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => navigate('/billing')}
          className="w-full p-3.5 flex items-center justify-between text-left hover:bg-[#F7FAF8] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#E5EFE8] border border-[#C9DED1] flex items-center justify-center text-[#355C50] shrink-0">
              <CreditCard className="w-4 h-4" strokeWidth={1.85} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#20332B]">Billing &amp; Pay My Bill</p>
              <p className="text-[11px] text-[#527D69]">Invoices, receipts, and demo payments</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#527D69] shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => navigate('/care?tab=forms')}
          className="w-full p-3.5 flex items-center justify-between text-left hover:bg-[#F7FAF8] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-amber-800 shrink-0">
              <FileText className="w-4 h-4" strokeWidth={1.85} />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#20332B]">Documents &amp; Consent History</p>
              <p className="text-[11px] text-[#527D69]">Sample intake and consent forms</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-[#527D69] shrink-0" />
        </button>
      </div>

      {/* Contact Us */}
      <Card className="space-y-3">
        <h2 className="text-sm font-semibold text-[#20332B]">Contact Practice</h2>
        <div className="space-y-1 text-xs text-[#527D69]">
          <p className="font-medium text-[#20332B]">{PROVIDER_PROFILE.name}, {PROVIDER_PROFILE.credentials}</p>
          <p className="flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-[#355C50]" />
            {PROVIDER_PROFILE.phone}
          </p>
          <p className="flex items-center gap-1.5 break-all">
            <Mail className="w-3.5 h-3.5 text-[#355C50] shrink-0" />
            <span>{PROVIDER_PROFILE.email}</span>
          </p>
        </div>

        {contactSent ? (
          <div className="rounded-xl bg-[#E5EFE8]/60 p-3 flex items-center gap-2 text-xs text-[#355C50]">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Demo message recorded.</span>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!contactMsg.trim() || !contactAck) return;
              setContactSent(true);
            }}
            className="space-y-2 pt-1"
          >
            <textarea
              rows={2}
              value={contactMsg}
              onChange={(e) => setContactMsg(e.target.value)}
              placeholder="Non-sensitive inquiry (do not share clinical details here)..."
              className="w-full p-2.5 rounded-xl bg-[#FAF9F6] border border-[#E5EFE8] text-xs"
            />
            <label className="flex items-start gap-2 text-[11px] text-[#527D69] cursor-pointer">
              <input
                type="checkbox"
                checked={contactAck}
                onChange={(e) => setContactAck(e.target.checked)}
                className="mt-0.5 accent-[#355C50]"
                required
              />
              <span>I acknowledge this form is not encrypted for sensitive clinical disclosures.</span>
            </label>
            <button
              type="submit"
              className="w-full h-10 rounded-xl bg-[#355C50] text-[#FAF9F6] text-xs font-semibold cursor-pointer"
            >
              Send Message
            </button>
          </form>
        )}
      </Card>

      {/* Crisis Support */}
      <Card className="bg-red-50/60 border-red-200 space-y-1.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-red-800">
          <AlertTriangle className="w-4 h-4" />
          <span>Crisis Support</span>
        </div>
        <p className="text-[11px] text-red-900/80 leading-relaxed">
          This app is not an emergency or continuously monitored service. If you are in crisis, call or text <strong>988</strong> (Suicide &amp; Crisis Lifeline) or call <strong>911</strong>.
        </p>
      </Card>

      <button
        type="button"
        onClick={handleLogout}
        className="w-full h-11 rounded-xl bg-white border border-[#E2E8E4] text-xs font-semibold text-red-700 flex items-center justify-center gap-2 cursor-pointer"
      >
        <LogOut className="w-4 h-4" />
        <span>Sign Out</span>
      </button>
      </div>
    </div>
  );
};
