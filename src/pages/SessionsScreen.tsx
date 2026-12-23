import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Calendar, Clock, Plus, ChevronRight, Users, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SERVICES, WORKSHOPS, PROVIDER_PROFILE } from '../data/mockData';
import { Card, StatusBadge, TopBar } from '../components/ui/CommonUI';

export const SessionsScreen: React.FC = () => {
  const navigate = useNavigate();
  const { appointments, workshopRegistrations } = useApp();
  const [activeTab, setActiveTab] = useState<'appointments' | 'services' | 'workshops'>('appointments');

  const upcoming = appointments.filter(
    (a) => a.status === 'Confirmed' || a.status === 'Pending Confirmation' || a.status === 'Reschedule Requested'
  );
  const past = appointments.filter((a) => a.status === 'Completed' || a.status === 'Cancelled');

  return (
    <div className="min-h-full bg-[#F2F6F3] pb-6 animate-fade-in">
      {/* Flush Native Header & Tab Bar */}
      <div className="bg-[#FAF9F6] border-b border-[#DCE6DF] sticky top-0 z-10">
        <div className="px-4 pt-3 pb-2 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-[#20332B]">Sessions</h1>
          <button
            type="button"
            onClick={() => navigate('/book')}
            className="h-9 px-3.5 rounded-xl bg-[#355C50] text-[#FAF9F6] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Request</span>
          </button>
        </div>

        <div className="grid grid-cols-3 px-2">
          {[
            { id: 'appointments', label: 'Appointments' },
            { id: 'services', label: 'Services' },
            { id: 'workshops', label: 'Workshops' },
          ].map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as typeof activeTab)}
                className={`relative h-10 text-xs font-semibold transition-colors cursor-pointer ${
                  active ? 'text-[#355C50]' : 'text-[#6D8278]'
                }`}
              >
                {t.label}
                {active && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-t-full bg-[#355C50]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-3.5 pt-3.5 space-y-4">

      {activeTab === 'appointments' && (
        <div className="space-y-4">
          <div className="space-y-2.5">
            <h2 className="text-xs font-semibold text-[#527D69] uppercase tracking-wider px-1">
              Upcoming &amp; Requests
            </h2>
            {upcoming.length === 0 ? (
              <Card className="text-center py-6">
                <Calendar className="w-8 h-8 text-[#527D69]/50 mx-auto mb-2" />
                <p className="text-sm font-medium text-[#20332B]">No upcoming appointments</p>
                <button
                  type="button"
                  onClick={() => navigate('/book')}
                  className="mt-3 px-4 py-2 rounded-xl bg-[#355C50] text-[#FAF9F6] text-xs font-semibold cursor-pointer"
                >
                  Request Appointment
                </button>
              </Card>
            ) : (
              upcoming.map((apt) => (
                <Card key={apt.id} onClick={() => navigate(`/sessions/${apt.id}`)}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#20332B]">{apt.serviceTitle}</p>
                      <p className="text-xs text-[#527D69] mt-0.5">{apt.appointmentType}</p>
                    </div>
                    <StatusBadge
                      status={apt.status}
                      tone={apt.status === 'Confirmed' ? 'sage' : 'amber'}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-[#E5EFE8] text-xs text-[#20332B]">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#527D69]" />
                      {apt.date} · {apt.time}
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#527D69]" />
                  </div>
                </Card>
              ))
            )}
          </div>

          {past.length > 0 && (
            <div className="space-y-2.5">
              <h2 className="text-xs font-semibold text-[#527D69] uppercase tracking-wider px-1">
                Previous Sessions
              </h2>
              {past.map((apt) => (
                <Card key={apt.id} onClick={() => navigate(`/sessions/${apt.id}`)} className="opacity-85">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#20332B]">{apt.serviceTitle}</p>
                      <p className="text-[11px] text-[#527D69] mt-0.5">
                        {apt.date} · {apt.appointmentType}
                      </p>
                    </div>
                    <StatusBadge status={apt.status} tone="neutral" />
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'services' && (
        <div className="space-y-3">
          {SERVICES.map((svc) => (
            <Card key={svc.id} onClick={() => navigate(`/services/${svc.id}`)}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-medium text-[#20332B]">{svc.title}</h3>
                  <p className="text-xs text-[#527D69] mt-1 leading-relaxed">{svc.shortDescription}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#527D69] shrink-0 mt-1" />
              </div>
              <div className="mt-3 pt-2.5 border-t border-[#E5EFE8] flex items-center justify-between text-[11px] text-[#355C50] font-medium">
                <span>{svc.duration}</span>
                <span>View details</span>
              </div>
            </Card>
          ))}

          <Card onClick={() => navigate('/provider')} className="bg-[#E5EFE8]/55 border-[#D3E3D9]">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-medium text-[#527D69]">Practice provider</p>
                <p className="text-sm font-semibold text-[#20332B] mt-0.5">
                  {PROVIDER_PROFILE.name}, {PROVIDER_PROFILE.credentials}
                </p>
                <p className="text-xs text-[#527D69] mt-1">View qualifications, philosophy, and methods</p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#355C50] shrink-0" />
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'workshops' && (
        <div className="space-y-3">
          {WORKSHOPS.map((w) => (
            <Card key={w.id} onClick={() => navigate('/workshop-register')}>
              <div className="flex items-center gap-2 text-[11px] font-medium text-[#355C50]">
                <Users className="w-3.5 h-3.5" />
                <span>{w.duration} Group Workshop</span>
              </div>
              <h3 className="text-sm font-semibold text-[#20332B] mt-1">{w.title}</h3>
              <p className="text-xs text-[#527D69] mt-1 leading-relaxed">{w.description}</p>
              <div className="mt-3 pt-2.5 border-t border-[#E5EFE8] flex items-center justify-between text-xs">
                <span className="text-[#527D69] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {w.venue.split('(')[0].trim()}
                </span>
                <span className="font-semibold text-[#355C50]">Register</span>
              </div>
            </Card>
          ))}

          {workshopRegistrations.length > 0 && (
            <div className="space-y-2 pt-2">
              <h2 className="text-xs font-semibold text-[#527D69] uppercase tracking-wider px-1">
                Your Workshop Requests
              </h2>
              {workshopRegistrations.map((reg) => (
                <Card key={reg.id}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#20332B]">{reg.workshopTitle}</p>
                      <p className="text-[11px] text-[#527D69] mt-0.5">Preferred: {reg.preferredDate}</p>
                    </div>
                    <StatusBadge status={reg.status} tone="amber" />
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
      </div>
    </div>
  );
};

export const AppointmentDetailScreen: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { appointments, updateAppointmentStatus } = useApp();
  const apt = appointments.find((a) => a.id === id);

  if (!apt) {
    return (
      <div className="min-h-full bg-[#FAF9F6]">
        <TopBar title="Appointment" />
        <div className="p-6 text-center text-sm text-[#527D69]">Appointment not found.</div>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-[#FAF9F6] pb-6">
      <TopBar title="Appointment Details" />
      <div className="p-4 space-y-4">
        <Card className="space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[11px] text-[#527D69]">Ref: {apt.referenceCode}</p>
              <h2 className="text-base font-semibold text-[#20332B] mt-0.5">{apt.serviceTitle}</h2>
              <p className="text-xs text-[#527D69]">{apt.appointmentType}</p>
            </div>
            <StatusBadge
              status={apt.status}
              tone={apt.status === 'Confirmed' ? 'sage' : apt.status === 'Cancelled' ? 'red' : 'amber'}
            />
          </div>

          <div className="pt-3 border-t border-[#E5EFE8] space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-[#527D69]">Provider</span>
              <span className="font-medium text-[#20332B] text-right">{apt.providerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#527D69]">Date &amp; Time</span>
              <span className="font-medium text-[#20332B]">{apt.date} · {apt.time}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#527D69]">Format</span>
              <span className="font-medium text-[#20332B]">{apt.format}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#527D69]">Payment</span>
              <span className="font-medium text-[#20332B]">{apt.paymentMethod}</span>
            </div>
          </div>

          {apt.notes && (
            <div className="pt-2 border-t border-[#E5EFE8]">
              <p className="text-[11px] text-[#527D69]">Notes</p>
              <p className="text-xs text-[#20332B] mt-0.5">{apt.notes}</p>
            </div>
          )}
        </Card>

        {(apt.status === 'Confirmed' || apt.status === 'Pending Confirmation') && (
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => updateAppointmentStatus(apt.id, 'Reschedule Requested')}
              className="w-full h-11 rounded-xl bg-white border border-[#E5EFE8] text-xs font-semibold text-[#20332B] cursor-pointer"
            >
              Request Reschedule
            </button>
            <button
              type="button"
              onClick={() => updateAppointmentStatus(apt.id, 'Cancelled')}
              className="w-full h-11 rounded-xl bg-white border border-red-200 text-xs font-semibold text-red-700 cursor-pointer"
            >
              Request Cancellation
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => navigate('/sessions')}
          className="w-full h-11 rounded-xl bg-[#E5EFE8] text-[#355C50] text-xs font-semibold cursor-pointer"
        >
          Back to Sessions
        </button>
      </div>
    </div>
  );
};
