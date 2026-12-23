import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TopBar, Card } from '../components/ui/CommonUI';

export const FormFillScreen: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { forms, user, submitForm } = useApp();
  const form = forms.find((f) => f.id === id);

  const [ack, setAck] = useState(form?.status === 'Submitted');
  const [notes, setNotes] = useState('');
  const [signature, setSignature] = useState(
    form?.signatureName ?? `${user?.firstName ?? 'Sarah'} ${user?.lastName ?? 'Jenkins'}`
  );
  const [done, setDone] = useState(false);

  if (!form) {
    return (
      <div className="min-h-full bg-[#FAF9F6]">
        <TopBar title="Form" />
        <div className="p-6 text-center text-sm text-[#527D69]">Form not found.</div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ack || !signature.trim()) return;
    submitForm(form.id, signature.trim(), false);
    setDone(true);
  };

  return (
    <div className="min-h-full bg-[#FAF9F6] pb-8">
      <TopBar title={form.title} />
      <div className="p-4 space-y-4">
        {done ? (
          <Card className="text-center py-6 space-y-3">
            <CheckCircle2 className="w-11 h-11 text-[#355C50] mx-auto" />
            <h2 className="text-base font-semibold text-[#20332B]">Sample Form Submitted</h2>
            <p className="text-xs text-[#527D69]">
              Signed electronically by {signature}.
            </p>
            <button
              type="button"
              onClick={() => navigate('/care?tab=forms', { replace: true })}
              className="w-full h-11 rounded-xl bg-[#355C50] text-[#FAF9F6] text-xs font-semibold cursor-pointer"
            >
              Back to My Care
            </button>
          </Card>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="rounded-xl bg-[#E5EFE8]/60 p-3 text-[11px] text-[#355C50]">
              Sample content pending practice approval. Do not enter real clinical or sensitive data.
            </div>

            <Card className="space-y-3">
              <p className="text-xs font-semibold text-[#20332B]">{form.title}</p>
              <p className="text-xs text-[#527D69] leading-relaxed">{form.description}</p>

              <div>
                <label className="block text-xs font-medium text-[#20332B] mb-1">
                  Additional Information (Optional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Enter demo notes..."
                  className="w-full p-3 rounded-xl bg-[#FAF9F6] border border-[#E5EFE8] text-xs"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-[#20332B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={ack}
                  onChange={(e) => setAck(e.target.checked)}
                  className="mt-0.5 accent-[#355C50]"
                  required
                />
                <span>
                  I have reviewed this sample {form.category.toLowerCase()} document and agree to the demonstration terms.
                </span>
              </label>

              <div>
                <label className="block text-xs font-medium text-[#20332B] mb-1">
                  Electronic Signature (Full Name)
                </label>
                <input
                  type="text"
                  value={signature}
                  onChange={(e) => setSignature(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl bg-[#FAF9F6] border border-[#E5EFE8] text-sm font-medium"
                  required
                />
              </div>
            </Card>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  submitForm(form.id, signature, true);
                  navigate('/care?tab=forms');
                }}
                className="h-12 rounded-xl bg-white border border-[#E5EFE8] text-xs font-semibold text-[#20332B] cursor-pointer"
              >
                Save Draft
              </button>
              <button
                type="submit"
                className="h-12 rounded-xl bg-[#355C50] text-[#FAF9F6] text-xs font-semibold cursor-pointer"
              >
                Submit Form
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
