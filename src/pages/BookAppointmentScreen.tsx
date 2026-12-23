import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Calendar, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SERVICES, PROVIDER_PROFILE } from '../data/mockData';
import { TopBar, Card } from '../components/ui/CommonUI';
import { ServiceId } from '../types';

const DEMO_SLOTS = ['09:00 AM', '10:00 AM', '11:30 AM', '01:30 PM', '03:00 PM', '04:30 PM'];

export const BookAppointmentScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, addAppointment } = useApp();

  const initialService = (searchParams.get('service') as ServiceId) || 'individual-psychotherapy';
  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState<ServiceId>(initialService);
  const selectedService = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0];

  const [appointmentType, setAppointmentType] = useState(selectedService.appointmentTypes[0]);
  const [date, setDate] = useState('2026-12-30');
  const [time, setTime] = useState('10:00 AM');
  const [format, setFormat] = useState<'Telehealth (Configurable)' | 'In-Person'>('Telehealth (Configurable)');
  const [paymentMethod, setPaymentMethod] = useState<'Insurance' | 'Self-Pay'>('Insurance');
  const [patientName, setPatientName] = useState(`${user?.firstName ?? 'Sarah'} ${user?.lastName ?? 'Jenkins'}`);
  const [patientEmail, setPatientEmail] = useState(user?.email ?? '');
  const [notes, setNotes] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleServiceChange = (id: ServiceId) => {
    setServiceId(id);
    const svc = SERVICES.find((s) => s.id === id);
    if (svc) setAppointmentType(svc.appointmentTypes[0]);
  };

  const handleSubmit = () => {
    const created = addAppointment({
      serviceId,
      serviceTitle: selectedService.title,
      appointmentType,
      providerName: `${PROVIDER_PROFILE.name}, ${PROVIDER_PROFILE.credentials}`,
      date,
      time,
      format,
      paymentMethod,
      status: 'Pending Confirmation',
      notes: notes.trim() || undefined,
    });
    setSubmittedRef(created.referenceCode);
    setStep(6);
  };

  return (
    <div className="min-h-full bg-[#FAF9F6] pb-8">
      <TopBar
        title="Request Appointment"
        onBack={() => (step > 1 && step < 6 ? setStep(step - 1) : navigate(-1))}
      />

      {step < 6 && (
        <div className="px-4 pt-3">
          <div className="flex items-center justify-between text-[11px] font-medium text-[#527D69] mb-1.5">
            <span>Step {step} of 5</span>
            <span>Demo Request</span>
          </div>
          <div className="h-1.5 bg-[#E5EFE8] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#355C50] transition-all duration-300"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
        </div>
      )}

      <div className="p-4 space-y-4">
        {step === 1 && (
          <div className="space-y-3">
            <h2 className="text-base font-semibold text-[#20332B]">Select Service &amp; Type</h2>
            {SERVICES.filter((s) => s.id !== 'healing-movement-workshops').map((svc) => (
              <Card
                key={svc.id}
                onClick={() => handleServiceChange(svc.id)}
                className={serviceId === svc.id ? 'border-[#355C50] bg-[#E5EFE8]/30' : ''}
              >
                <p className="text-sm font-semibold text-[#20332B]">{svc.title}</p>
                <p className="text-xs text-[#527D69] mt-1">{svc.shortDescription}</p>
              </Card>
            ))}

            <div className="pt-2">
              <p className="text-xs font-semibold text-[#20332B] mb-2">Appointment Type</p>
              <div className="flex flex-wrap gap-2">
                {selectedService.appointmentTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setAppointmentType(type)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium cursor-pointer ${
                      appointmentType === type
                        ? 'bg-[#355C50] text-[#FAF9F6]'
                        : 'bg-white border border-[#E5EFE8] text-[#20332B]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep(2)}
              className="w-full h-12 rounded-xl bg-[#355C50] text-[#FAF9F6] text-sm font-semibold mt-4 cursor-pointer"
            >
              Continue
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-[#20332B]">Provider &amp; Format</h2>
            <Card className="bg-[#E5EFE8]/40">
              <p className="text-[11px] text-[#527D69]">Selected Provider</p>
              <p className="text-sm font-semibold text-[#20332B] mt-0.5">
                {PROVIDER_PROFILE.name}, {PROVIDER_PROFILE.credentials}
              </p>
            </Card>

            <div>
              <p className="text-xs font-semibold text-[#20332B] mb-2">Session Format</p>
              <div className="grid grid-cols-2 gap-2">
                {(['Telehealth (Configurable)', 'In-Person'] as const).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setFormat(fmt)}
                    className={`h-11 px-3 rounded-xl text-xs font-medium border cursor-pointer ${
                      format === fmt
                        ? 'bg-[#355C50] text-[#FAF9F6] border-[#355C50]'
                        : 'bg-white text-[#20332B] border-[#E5EFE8]'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-[#527D69] mt-1.5">
                Telehealth availability remains configurable until confirmed by the practice.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setStep(3)}
              className="w-full h-12 rounded-xl bg-[#355C50] text-[#FAF9F6] text-sm font-semibold cursor-pointer"
            >
              Continue
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-[#20332B]">Preferred Date &amp; Time</h2>
            <div className="rounded-xl bg-[#E5EFE8]/60 p-3 text-[11px] text-[#355C50]">
              Note: These are configurable demo time slots, not live provider availability.
            </div>

            <div>
              <label className="block text-xs font-medium text-[#20332B] mb-1.5">
                <Calendar className="w-3.5 h-3.5 inline mr-1" />
                Preferred Date
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-white border border-[#E5EFE8] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#20332B] mb-2">
                <Clock className="w-3.5 h-3.5 inline mr-1" />
                Preferred Time Slot
              </label>
              <div className="grid grid-cols-3 gap-2">
                {DEMO_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTime(slot)}
                    className={`h-11 px-1 rounded-xl text-[11px] font-medium border cursor-pointer ${
                      time === slot
                        ? 'bg-[#355C50] text-[#FAF9F6] border-[#355C50]'
                        : 'bg-white text-[#20332B] border-[#E2E8E4]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep(4)}
              className="w-full h-12 rounded-xl bg-[#355C50] text-[#FAF9F6] text-sm font-semibold cursor-pointer"
            >
              Continue
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-[#20332B]">Payment &amp; Patient Details</h2>
            <div>
              <p className="text-xs font-semibold text-[#20332B] mb-2">Payment Preference</p>
              <div className="grid grid-cols-2 gap-2">
                {(['Insurance', 'Self-Pay'] as const).map((pm) => (
                  <button
                    key={pm}
                    type="button"
                    onClick={() => setPaymentMethod(pm)}
                    className={`h-11 rounded-xl text-xs font-medium border cursor-pointer ${
                      paymentMethod === pm
                        ? 'bg-[#355C50] text-[#FAF9F6] border-[#355C50]'
                        : 'bg-white text-[#20332B] border-[#E5EFE8]'
                    }`}
                  >
                    {pm}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#20332B] mb-1">Full Name</label>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-white border border-[#E5EFE8] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#20332B] mb-1">Email</label>
              <input
                type="email"
                value={patientEmail}
                onChange={(e) => setPatientEmail(e.target.value)}
                className="w-full h-11 px-3 rounded-xl bg-white border border-[#E5EFE8] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#20332B] mb-1">Optional Notes</label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any scheduling preferences or non-urgent notes..."
                className="w-full p-3 rounded-xl bg-white border border-[#E5EFE8] text-xs"
              />
            </div>

            <button
              type="button"
              onClick={() => setStep(5)}
              className="w-full h-12 rounded-xl bg-[#355C50] text-[#FAF9F6] text-sm font-semibold cursor-pointer"
            >
              Review Request
            </button>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4">
            <h2 className="text-base font-semibold text-[#20332B]">Review Appointment Request</h2>
            <Card className="space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#527D69]">Service</span>
                <span className="font-semibold text-[#20332B]">{selectedService.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#527D69]">Type</span>
                <span className="font-medium text-[#20332B]">{appointmentType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#527D69]">Date &amp; Time</span>
                <span className="font-medium text-[#20332B]">{date} · {time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#527D69]">Format</span>
                <span className="font-medium text-[#20332B]">{format}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#527D69]">Payment</span>
                <span className="font-medium text-[#20332B]">{paymentMethod}</span>
              </div>
            </Card>

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full h-12 rounded-xl bg-[#355C50] text-[#FAF9F6] text-sm font-semibold cursor-pointer"
            >
              Submit Request
            </button>
          </div>
        )}

        {step === 6 && (
          <Card className="text-center py-6 space-y-3">
            <CheckCircle2 className="w-11 h-11 text-[#355C50] mx-auto" />
            <h2 className="text-base font-semibold text-[#20332B]">Request Submitted</h2>
            <p className="text-xs text-[#527D69]">
              Reference: <span className="font-semibold text-[#20332B]">{submittedRef}</span>
            </p>
            <p className="text-xs text-[#527D69] leading-relaxed">
              Status: <span className="font-medium text-amber-700">Pending Confirmation</span>. Our team will confirm your session details directly.
            </p>
            <button
              type="button"
              onClick={() => navigate('/sessions', { replace: true })}
              className="w-full h-11 rounded-xl bg-[#355C50] text-[#FAF9F6] text-xs font-semibold mt-2 cursor-pointer"
            >
              View in Sessions
            </button>
          </Card>
        )}
      </div>
    </div>
  );
};
