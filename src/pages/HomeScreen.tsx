import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarPlus,
  Users,
  Headphones,
  CreditCard,
  Play,
  ChevronRight,
  AlertCircle,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card, StatusBadge } from '../components/ui/CommonUI';
import { MEDITATION_TRACKS, WORKSHOPS } from '../data/mockData';

export const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user, appointments, forms, invoices, insurance } = useApp();

  const upcomingApt = appointments.find(
    (a) => a.status === 'Confirmed' || a.status === 'Pending Confirmation'
  );

  const pendingFormsCount = forms.filter((f) => f.required && f.status !== 'Submitted').length;
  const unpaidInvoices = invoices.filter((i) => i.status === 'Unpaid' || i.status === 'Failed');
  const insuranceNeedsAction = insurance.status === 'Not Submitted' || insurance.status === 'Action Required';
  const hasActionRequired = pendingFormsCount > 0 || unpaidInvoices.length > 0 || insuranceNeedsAction;

  const recommendedMeditation = MEDITATION_TRACKS[0];
  const featuredWorkshop = WORKSHOPS[0];

  const quickActions = [
    {
      label: 'Book Session',
      icon: CalendarPlus,
      route: '/book',
      tileClass: 'bg-[#E5EFE8] border-[#C9DED1] text-[#355C50]',
    },
    {
      label: 'Workshops',
      icon: Users,
      route: '/workshop-register',
      tileClass: 'bg-amber-50 border-amber-200/80 text-amber-800',
    },
    {
      label: 'Meditate',
      icon: Headphones,
      route: '/wellness?tab=meditations',
      tileClass: 'bg-teal-50 border-teal-200/80 text-teal-800',
    },
    {
      label: 'Pay Bill',
      icon: CreditCard,
      route: '/billing',
      tileClass: 'bg-orange-50 border-orange-200/80 text-orange-800',
    },
  ];

  return (
    <div className="min-h-full bg-[#F2F6F3] pb-6 animate-fade-in">
      {/* Native Top Quick-Action Strip */}
      <div className="bg-[#FAF9F6] border-b border-[#DCE6DF] px-3 py-2.5">
        <div className="grid grid-cols-4 gap-1.5">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                type="button"
                onClick={() => navigate(action.route)}
                className="flex flex-col items-center justify-center gap-1.5 py-1.5 px-0.5 rounded-xl hover:bg-[#E5EFE8]/50 transition-colors cursor-pointer min-h-[64px]"
              >
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${action.tileClass}`}>
                  <Icon className="w-[18px] h-[18px]" strokeWidth={1.85} />
                </div>
                <span className="text-[10px] sm:text-[11px] font-medium text-[#20332B] text-center leading-tight whitespace-nowrap">
                  {action.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-3.5 pt-3.5 space-y-4">
        {/* Compact Hero Banner */}
        <div className="relative rounded-2xl overflow-hidden border border-[#D3E3D9] bg-[#20332B] shadow-xs">
          <img
            src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80"
            alt="Mindful movement outdoors"
            className="w-full h-36 object-cover opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#192822]/90 via-[#192822]/40 to-transparent p-3.5 flex flex-col justify-end">
            <h1 className="text-[16px] font-semibold text-[#FAF9F6] tracking-tight leading-snug">
              Mindful care and integrative healing
            </h1>
            <p className="text-[11.5px] text-[#E5EFE8] mt-0.5 leading-snug">
              Individual therapy, group movement, and daily wellness
            </p>
            <div className="mt-2.5">
              <button
                type="button"
                onClick={() => navigate('/book')}
                className="px-3.5 py-1.5 rounded-lg bg-[#FAF9F6] text-[#20332B] text-xs font-semibold cursor-pointer hover:bg-[#E5EFE8] transition-colors shadow-xs"
              >
                Request appointment
              </button>
            </div>
          </div>
        </div>

        {/* Upcoming Session OR New Patient Card */}
        <section className="space-y-2">
          <div className="flex items-center justify-between px-0.5">
            <h2 className="text-[13px] font-semibold text-[#20332B]">Your Care</h2>
            <button
              type="button"
              onClick={() => navigate('/sessions')}
              className="text-xs font-medium text-[#355C50] flex items-center gap-0.5 cursor-pointer"
            >
              <span>All sessions</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
          {!user?.isNewPatient && upcomingApt ? (
            <Card className="p-0 overflow-hidden border-[#C9DED1]">
              <div className="bg-[#E5EFE8]/55 px-3.5 py-2.5 border-b border-[#DCE6DF] flex items-center justify-between gap-2">
                <p className="text-[11px] font-semibold text-[#355C50]">Upcoming session</p>
                <StatusBadge
                  status={upcomingApt.status}
                  tone={upcomingApt.status === 'Confirmed' ? 'sage' : 'amber'}
                />
              </div>
              <div className="p-3.5">
                <h3 className="text-[15px] font-semibold text-[#20332B] truncate">
                  {upcomingApt.serviceTitle}
                </h3>
                <p className="text-xs text-[#527D69] mt-0.5 truncate">{upcomingApt.providerName}</p>

                <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-[#E2E8E4]">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#20332B]">
                    <Clock className="w-3.5 h-3.5 text-[#355C50]" strokeWidth={1.85} />
                    <span>
                      {upcomingApt.date} · {upcomingApt.time}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/sessions/${upcomingApt.id}`)}
                    className="text-xs font-semibold text-[#355C50] flex items-center gap-0.5 hover:underline cursor-pointer"
                  >
                    View details
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="bg-[#E5EFE8]/70 border-[#D3E3D9] p-3.5">
              <h3 className="text-[15px] font-semibold text-[#20332B]">Start your care journey</h3>
              <p className="text-xs text-[#527D69] mt-1">
                Request an initial consultation or explore our integrative therapy services.
              </p>
              <button
                type="button"
                onClick={() => navigate('/book')}
                className="mt-3 w-full h-11 rounded-xl bg-[#355C50] text-[#FAF9F6] text-xs font-semibold cursor-pointer"
              >
                Request appointment
              </button>
            </Card>
          )}
        </section>

        {/* Daily Wellness & Workshop Section */}
        <section className="space-y-2">
          <div className="flex items-center justify-between px-0.5">
            <h2 className="text-[13px] font-semibold text-[#20332B]">Recommended for you</h2>
            <button
              type="button"
              onClick={() => navigate('/wellness')}
              className="text-xs font-medium text-[#355C50] flex items-center gap-0.5 cursor-pointer"
            >
              <span>Wellness hub</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-[#E2E8E4] shadow-[0_1px_3px_rgba(32,51,43,0.04)] divide-y divide-[#E2E8E4] overflow-hidden">
            <button
              type="button"
              onClick={() => navigate(`/wellness?tab=meditations&track=${recommendedMeditation.id}`)}
              className="w-full p-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F7FAF8] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-teal-50 border border-teal-200/80 flex items-center justify-center text-teal-800 shrink-0">
                  <Headphones className="w-5 h-5" strokeWidth={1.85} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-teal-800">Daily wellness</p>
                  <h3 className="text-sm font-semibold text-[#20332B] truncate">
                    {recommendedMeditation.title}
                  </h3>
                  <p className="text-xs text-[#527D69]">
                    {recommendedMeditation.durationLabel} · {recommendedMeditation.category}
                  </p>
                </div>
              </div>
              <div className="w-9 h-9 rounded-full bg-[#355C50] text-[#FAF9F6] flex items-center justify-center shrink-0">
                <Play className="w-4 h-4 ml-0.5" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('/workshop-register')}
              className="w-full p-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F7FAF8] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-center text-amber-800 shrink-0">
                  <Users className="w-5 h-5" strokeWidth={1.85} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-amber-800">Healing Movement workshop</p>
                  <h3 className="text-sm font-semibold text-[#20332B] truncate">
                    {featuredWorkshop.title}
                  </h3>
                  <p className="text-xs text-[#527D69] truncate">
                    Three-hour group session: dance, yoga, and meditation
                  </p>
                </div>
              </div>
              <span className="shrink-0 px-3 py-1.5 rounded-lg bg-[#E5EFE8] text-[#355C50] text-xs font-semibold">
                View
              </span>
            </button>
          </div>
        </section>

        {/* Conditional Action Required */}
        {hasActionRequired && (
          <section className="space-y-2">
            <h2 className="text-[13px] font-semibold text-[#20332B] px-0.5">Action required</h2>
            <div className="bg-white rounded-2xl border border-[#E2E8E4] shadow-[0_1px_3px_rgba(32,51,43,0.04)] divide-y divide-[#E2E8E4] overflow-hidden">
              {pendingFormsCount > 0 && (
                <button
                  type="button"
                  onClick={() => navigate('/care?tab=forms')}
                  className="w-full p-3.5 flex items-center justify-between text-left hover:bg-[#F7FAF8] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0">
                      <AlertCircle className="w-4 h-4" strokeWidth={1.85} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#20332B] truncate">
                        {pendingFormsCount} pending intake or consent form{pendingFormsCount > 1 ? 's' : ''}
                      </p>
                      <p className="text-[11px] text-[#527D69]">Review and sign sample forms</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#527D69] shrink-0" />
                </button>
              )}
              {unpaidInvoices.length > 0 && (
                <button
                  type="button"
                  onClick={() => navigate('/billing')}
                  className="w-full p-3.5 flex items-center justify-between text-left hover:bg-[#F7FAF8] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#E5EFE8] flex items-center justify-center text-[#355C50] shrink-0">
                      <CreditCard className="w-4 h-4" strokeWidth={1.85} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#20332B]">
                        Demo balance: ${unpaidInvoices.reduce((s, i) => s + i.amount, 0).toFixed(2)}
                      </p>
                      <p className="text-[11px] text-[#527D69]">View itemized invoice</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#527D69] shrink-0" />
                </button>
              )}
              {insuranceNeedsAction && (
                <button
                  type="button"
                  onClick={() => navigate('/insurance')}
                  className="w-full p-3.5 flex items-center justify-between text-left hover:bg-[#F7FAF8] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#E5EFE8] flex items-center justify-center text-[#355C50] shrink-0">
                      <ShieldCheck className="w-4 h-4" strokeWidth={1.85} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#20332B]">Insurance: {insurance.status}</p>
                      <p className="text-[11px] text-[#527D69]">Update insurance details</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#527D69] shrink-0" />
                </button>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
