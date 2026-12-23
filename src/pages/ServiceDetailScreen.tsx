import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Clock, CheckCircle2, UserCheck, Phone, Mail } from 'lucide-react';
import { SERVICES, PROVIDER_PROFILE } from '../data/mockData';
import { TopBar, Card } from '../components/ui/CommonUI';

export const ServiceDetailScreen: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = SERVICES.find((s) => s.id === id) ?? SERVICES[0];

  const handleAction = () => {
    if (service.id === 'healing-movement-workshops') {
      navigate('/workshop-register');
    } else {
      navigate(`/book?service=${service.id}`);
    }
  };

  return (
    <div className="min-h-full flex flex-col bg-[#F4F7F5]">
      <TopBar title={service.title} />
      <div className="flex-1 p-4 space-y-4">
        <Card className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-medium text-[#355C50]">
            <Clock className="w-4 h-4" />
            <span>{service.duration}</span>
          </div>
          <p className="text-sm text-[#20332B] leading-relaxed">{service.fullDescription}</p>

          <div className="pt-2 space-y-1.5">
            {service.highlights.map((h) => (
              <div key={h} className="flex items-center gap-2 text-xs text-[#527D69]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#355C50] shrink-0" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card onClick={() => navigate('/provider')} className="space-y-1">
          <p className="text-[11px] font-medium text-[#527D69]">Provider</p>
          <p className="text-sm font-semibold text-[#20332B]">
            {PROVIDER_PROFILE.name}, {PROVIDER_PROFILE.credentials}
          </p>
          <p className="text-xs text-[#355C50] font-medium">View Provider Profile →</p>
        </Card>

        <Card className="space-y-2.5">
          <div>
            <p className="text-xs font-semibold text-[#20332B]">Pricing &amp; Insurance</p>
            <p className="text-xs text-[#527D69] mt-0.5">{service.pricingInfo}</p>
          </div>
          <div className="pt-2 border-t border-[#E5EFE8]">
            <p className="text-xs font-semibold text-[#20332B]">Eligibility</p>
            <p className="text-xs text-[#527D69] mt-0.5">{service.eligibilityInfo}</p>
          </div>
        </Card>
      </div>

      <div className="sticky bottom-0 p-4 bg-white/95 backdrop-blur-md border-t border-[#E2E8E4] safe-bottom">
        <button
          type="button"
          onClick={handleAction}
          className="w-full h-12 rounded-xl bg-[#355C50] text-[#FAF9F6] text-sm font-semibold cursor-pointer"
        >
          {service.id === 'healing-movement-workshops' ? 'Request Workshop Registration' : 'Request Appointment'}
        </button>
      </div>
    </div>
  );
};

export const ProviderProfileScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-full bg-[#FAF9F6] pb-8">
      <TopBar title="Provider Profile" />
      <div className="p-4 space-y-4">
        <Card className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-[#E5EFE8] text-[#355C50] flex items-center justify-center font-semibold text-lg shrink-0">
              CM
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#20332B]">{PROVIDER_PROFILE.name}</h2>
              <p className="text-xs font-medium text-[#355C50]">{PROVIDER_PROFILE.credentials} · {PROVIDER_PROFILE.title}</p>
            </div>
          </div>
          <p className="text-xs text-[#20332B] leading-relaxed">{PROVIDER_PROFILE.bio}</p>
        </Card>

        <Card className="space-y-2">
          <h3 className="text-xs font-semibold text-[#20332B]">Therapeutic Philosophy</h3>
          <p className="text-xs text-[#527D69] leading-relaxed">{PROVIDER_PROFILE.philosophy}</p>
        </Card>

        <Card className="space-y-2">
          <h3 className="text-xs font-semibold text-[#20332B]">Qualifications</h3>
          <ul className="space-y-1.5">
            {PROVIDER_PROFILE.qualifications.map((q) => (
              <li key={q} className="flex items-center gap-2 text-xs text-[#527D69]">
                <UserCheck className="w-3.5 h-3.5 text-[#355C50] shrink-0" />
                <span>{q}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="space-y-2">
          <h3 className="text-xs font-semibold text-[#20332B]">Integrative Methods</h3>
          <div className="flex flex-wrap gap-1.5">
            {PROVIDER_PROFILE.methods.map((m) => (
              <span key={m} className="px-2.5 py-1 rounded-full bg-[#E5EFE8] text-[#355C50] text-[11px] font-medium">
                {m}
              </span>
            ))}
          </div>
        </Card>

        <Card className="space-y-2">
          <h3 className="text-xs font-semibold text-[#20332B]">Practice Contact</h3>
          <p className="flex items-center gap-2 text-xs text-[#527D69]">
            <Phone className="w-3.5 h-3.5 text-[#355C50]" />
            {PROVIDER_PROFILE.phone}
          </p>
          <p className="flex items-center gap-2 text-xs text-[#527D69]">
            <Mail className="w-3.5 h-3.5 text-[#355C50]" />
            {PROVIDER_PROFILE.email}
          </p>
        </Card>

        <button
          type="button"
          onClick={() => navigate('/book')}
          className="w-full h-12 rounded-xl bg-[#355C50] text-[#FAF9F6] text-sm font-semibold cursor-pointer"
        >
          Request Appointment
        </button>
      </div>
    </div>
  );
};
