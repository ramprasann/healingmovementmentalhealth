import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Circle, FileText, Send, Plus, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card, StatusBadge } from '../components/ui/CommonUI';

export const CareScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialTab = (searchParams.get('tab') as 'plan' | 'forms' | 'messages') || 'plan';
  const [activeTab, setActiveTab] = useState<'plan' | 'forms' | 'messages'>(initialTab);
  const [newGoal, setNewGoal] = useState('');
  const [msgInput, setMsgInput] = useState('');

  const {
    goals,
    toggleGoal,
    addGoal,
    summaries,
    activities,
    toggleActivity,
    forms,
    messages,
    sendMessage,
  } = useApp();

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoal.trim()) return;
    addGoal(newGoal.trim(), 'Personal');
    setNewGoal('');
  };

  const handleSendMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgInput.trim()) return;
    sendMessage(msgInput.trim());
    setMsgInput('');
  };

  return (
    <div className="min-h-full flex flex-col bg-[#F2F6F3] animate-fade-in">
      {/* Flush Native Header & Tab Bar */}
      <div className="bg-[#FAF9F6] border-b border-[#DCE6DF] sticky top-0 z-10 shrink-0">
        <div className="px-4 pt-3 pb-2">
          <h1 className="text-lg font-semibold text-[#20332B]">My Care</h1>
        </div>
        <div className="grid grid-cols-3 px-2">
          {[
            { id: 'plan', label: 'Care Plan' },
            { id: 'forms', label: 'Forms' },
            { id: 'messages', label: 'Messages' },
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

      <div className="flex-1 flex flex-col px-3.5 pt-3.5 pb-6">

      {activeTab === 'plan' && (
        <div className="space-y-4">
          {/* Personal Wellness Goals */}
          <Card className="space-y-3">
            <h2 className="text-sm font-semibold text-[#20332B]">Personal Wellness Goals</h2>
            <div className="space-y-2">
              {goals.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => toggleGoal(g.id)}
                  className="w-full flex items-start gap-2.5 text-left py-1.5 cursor-pointer"
                >
                  {g.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-[#355C50] shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-4 h-4 text-[#527D69] shrink-0 mt-0.5" />
                  )}
                  <span className={`text-xs ${g.completed ? 'line-through text-[#527D69]' : 'text-[#20332B]'}`}>
                    {g.title}
                  </span>
                </button>
              ))}
            </div>
            <form onSubmit={handleAddGoal} className="flex gap-2 pt-1">
              <input
                type="text"
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                placeholder="Add a personal wellness goal..."
                className="flex-1 h-10 px-3 rounded-xl bg-[#FAF9F6] border border-[#E5EFE8] text-xs"
              />
              <button
                type="submit"
                aria-label="Add goal"
                className="w-10 h-10 rounded-xl bg-[#355C50] text-[#FAF9F6] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </form>
          </Card>

          {/* Assigned Activities */}
          <Card className="space-y-3">
            <h2 className="text-sm font-semibold text-[#20332B]">Assigned Activities</h2>
            <div className="space-y-2.5">
              {activities.map((act) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => toggleActivity(act.id)}
                  className="w-full flex items-start gap-2.5 text-left p-2.5 rounded-xl bg-[#FAF9F6] border border-[#E5EFE8] cursor-pointer"
                >
                  {act.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-[#355C50] shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-4 h-4 text-[#527D69] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className={`text-xs font-semibold ${act.completed ? 'line-through text-[#527D69]' : 'text-[#20332B]'}`}>
                      {act.title}
                    </p>
                    <p className="text-[11px] text-[#527D69] mt-0.5">{act.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          {/* Released Session Summaries */}
          <div className="space-y-2">
            <h2 className="text-xs font-semibold text-[#527D69] uppercase tracking-wider px-1">
              Released Session Summaries (Demo)
            </h2>
            {summaries.map((sum) => (
              <Card key={sum.id} className="space-y-2">
                <div className="flex justify-between items-center">
                  <p className="text-xs font-semibold text-[#20332B]">{sum.title}</p>
                  <span className="text-[11px] text-[#527D69]">{sum.date}</span>
                </div>
                <p className="text-xs text-[#527D69] leading-relaxed">{sum.summary}</p>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'forms' && (
        <div className="space-y-3">
          <div className="rounded-xl bg-[#E5EFE8]/60 p-3 text-[11px] text-[#355C50]">
            All clinical and legal form content below is sample content pending practice approval.
          </div>

          {forms.map((form) => (
            <Card key={form.id} onClick={() => navigate(`/forms/fill/${form.id}`)}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <FileText className="w-4 h-4 text-[#355C50] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-semibold text-[#20332B]">{form.title}</p>
                    <p className="text-[11px] text-[#527D69] mt-0.5">{form.description}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#527D69] shrink-0" />
              </div>
              <div className="mt-2.5 pt-2 border-t border-[#E5EFE8] flex items-center justify-between">
                <span className="text-[11px] text-[#527D69]">{form.category}</span>
                <StatusBadge
                  status={form.status}
                  tone={form.status === 'Submitted' ? 'sage' : form.status === 'Draft' ? 'neutral' : 'amber'}
                />
              </div>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'messages' && (
        <div className="flex-1 flex flex-col min-h-0">
          <div className="rounded-xl bg-[#E5EFE8]/70 border border-[#D3E3D9] p-2.5 text-[11px] text-[#355C50] mb-3 shrink-0">
            Secure messaging prototype. Not for emergencies—call 988 or 911 if in crisis.
          </div>
          <div className="flex-1 overflow-y-auto space-y-2.5 pb-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[85%] rounded-2xl p-3 text-xs ${
                  m.sender === 'Patient'
                    ? 'ml-auto bg-[#355C50] text-[#FAF9F6]'
                    : 'bg-white border border-[#E2E8E4] text-[#20332B]'
                }`}
              >
                <p className="leading-relaxed">{m.text}</p>
                <p className={`text-[10px] mt-1 ${m.sender === 'Patient' ? 'text-[#E5EFE8]' : 'text-[#527D69]'}`}>
                  {m.sender} · {m.timestamp}
                </p>
              </div>
            ))}
          </div>
          <form onSubmit={handleSendMsg} className="flex gap-2 pt-2.5 border-t border-[#E2E8E4] shrink-0">
            <input
              type="text"
              value={msgInput}
              onChange={(e) => setMsgInput(e.target.value)}
              placeholder="Write a non-urgent message..."
              className="flex-1 h-11 px-3 rounded-xl bg-white border border-[#E2E8E4] text-xs"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-11 h-11 rounded-xl bg-[#355C50] text-[#FAF9F6] flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
      </div>
    </div>
  );
};
