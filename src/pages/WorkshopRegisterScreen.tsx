import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Clock, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { WORKSHOPS } from '../data/mockData';
import { TopBar, Card } from '../components/ui/CommonUI';

export const WorkshopRegisterScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user, addWorkshopRegistration } = useApp();
  const workshop = WORKSHOPS[0];

  const [step, setStep] = useState<'detail' | 'form' | 'done'>('detail');
  const [preferredDate, setPreferredDate] = useState('2027-01-18');
  const [name, setName] = useState(`${user?.firstName ?? 'Sarah'} ${user?.lastName ?? 'Jenkins'}`);
  const [email, setEmail] = useState(user?.email ?? '');
  const [consent, setConsent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return;
    addWorkshopRegistration({
      workshopId: workshop.id,
      workshopTitle: workshop.title,
      preferredDate,
      participantName: name,
      participantEmail: email,
    });
    setStep('done');
  };

  return (
    <div className="min-h-full bg-[#FAF9F6] pb-8">
      <TopBar
        title="Healing Movement Workshop"
        onBack={() => (step === 'form' ? setStep('detail') : navigate(-1))}
      />

      <div className="p-4 space-y-4">
        {step === 'detail' && (
          <>
            <Card className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-[#355C50]">
                <Clock className="w-4 h-4" />
                <span>{workshop.duration}</span>
              </div>
              <h2 className="text-lg font-semibold text-[#20332B]">{workshop.title}</h2>
              <p className="text-xs text-[#527D69] leading-relaxed">{workshop.description}</p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {workshop.activities.map((act) => (
                  <span key={act} className="px-2.5 py-1 rounded-full bg-[#E5EFE8] text-[#355C50] text-[11px] font-medium">
                    {act}
                  </span>
                ))}
              </div>
            </Card>

            <Card className="space-y-2 text-xs">
              <p><span className="font-semibold text-[#20332B]">Facilitator:</span> <span className="text-[#527D69]">{workshop.facilitator}</span></p>
              <p><span className="font-semibold text-[#20332B]">Schedule:</span> <span className="text-[#527D69]">{workshop.dateLabel}</span></p>
              <p><span className="font-semibold text-[#20332B]">Venue:</span> <span className="text-[#527D69]">{workshop.venue}</span></p>
              <p><span className="font-semibold text-[#20332B]">Capacity &amp; Fee:</span> <span className="text-[#527D69]">{workshop.feeLabel}</span></p>
            </Card>

            <Card className="space-y-2 text-xs">
              <p className="font-semibold text-[#20332B]">Eligibility &amp; Preparation</p>
              <p className="text-[#527D69]">{workshop.eligibility}</p>
              <ul className="list-disc pl-4 text-[#527D69] space-y-1 pt-1">
                {workshop.preparation.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </Card>

            <button
              type="button"
              onClick={() => setStep('form')}
              className="w-full h-12 rounded-xl bg-[#355C50] text-[#FAF9F6] text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Users className="w-4 h-4" />
              <span>Request Registration</span>
            </button>
          </>
        )}

        {step === 'form' && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Card className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#20332B] mb-1">Preferred Workshop Date</label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-[#FAF9F6] border border-[#E5EFE8] text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#20332B] mb-1">Participant Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-[#FAF9F6] border border-[#E5EFE8] text-sm"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#20332B] mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-[#FAF9F6] border border-[#E5EFE8] text-sm"
                  required
                />
              </div>
              <label className="flex items-start gap-2.5 text-xs text-[#527D69] pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 accent-[#355C50]"
                  required
                />
                <span>
                  I acknowledge this is a sample workshop registration request and that schedule, capacity, and fees are confirmed by the practice.
                </span>
              </label>
            </Card>

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#355C50] text-[#FAF9F6] text-sm font-semibold cursor-pointer"
            >
              Submit Registration Request
            </button>
          </form>
        )}

        {step === 'done' && (
          <Card className="text-center py-6 space-y-3">
            <CheckCircle2 className="w-11 h-11 text-[#355C50] mx-auto" />
            <h2 className="text-base font-semibold text-[#20332B]">Registration Requested</h2>
            <p className="text-xs text-[#527D69]">
              Your request for {workshop.title} has been saved.
            </p>
            <button
              type="button"
              onClick={() => navigate('/sessions')}
              className="w-full h-11 rounded-xl bg-[#355C50] text-[#FAF9F6] text-xs font-semibold cursor-pointer"
            >
              Back to Sessions
            </button>
          </Card>
        )}
      </div>
    </div>
  );
};
