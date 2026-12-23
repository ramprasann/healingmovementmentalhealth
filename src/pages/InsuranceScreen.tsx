import React, { useState } from 'react';
import { ShieldCheck, Upload, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TopBar, Card, StatusBadge } from '../components/ui/CommonUI';
import { InsuranceRecord } from '../types';

export const InsuranceScreen: React.FC = () => {
  const { insurance, updateInsurance } = useApp();
  const [form, setForm] = useState<InsuranceRecord>(insurance);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateInsurance({ ...form, status: 'Pending' });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="min-h-full bg-[#FAF9F6] pb-8">
      <TopBar title="Insurance" />
      <div className="p-4 space-y-4">
        <Card className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#355C50]" />
            <div>
              <p className="text-xs font-semibold text-[#20332B]">Verification Status</p>
              <p className="text-[11px] text-[#527D69]">Accepted: Optum, UnitedHealthcare, Medicare</p>
            </div>
          </div>
          <StatusBadge
            status={form.status}
            tone={form.status === 'Verified' ? 'sage' : form.status === 'Action Required' ? 'red' : 'amber'}
          />
        </Card>

        <div className="rounded-xl bg-[#E5EFE8]/60 p-3 text-[11px] text-[#355C50]">
          Insurance acceptance does not guarantee coverage. Benefits are verified directly by the practice.
        </div>

        <form onSubmit={handleSave} className="space-y-3">
          <Card className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-[#20332B] mb-1">Insurance Provider</label>
              <select
                value={form.provider}
                onChange={(e) => setForm({ ...form, provider: e.target.value as InsuranceRecord['provider'] })}
                className="w-full h-11 px-3 rounded-xl bg-[#FAF9F6] border border-[#E5EFE8] text-sm"
              >
                <option value="">Select provider</option>
                <option value="Optum">Optum</option>
                <option value="UnitedHealthcare">UnitedHealthcare</option>
                <option value="Medicare">Medicare</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#20332B] mb-1">Plan Name</label>
              <input
                type="text"
                value={form.planName}
                onChange={(e) => setForm({ ...form, planName: e.target.value })}
                className="w-full h-11 px-3 rounded-xl bg-[#FAF9F6] border border-[#E5EFE8] text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-medium text-[#20332B] mb-1">Member ID</label>
                <input
                  type="text"
                  value={form.memberId}
                  onChange={(e) => setForm({ ...form, memberId: e.target.value })}
                  className="w-full h-11 px-3 rounded-xl bg-[#FAF9F6] border border-[#E5EFE8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#20332B] mb-1">Group Number</label>
                <input
                  type="text"
                  value={form.groupNumber}
                  onChange={(e) => setForm({ ...form, groupNumber: e.target.value })}
                  className="w-full h-11 px-3 rounded-xl bg-[#FAF9F6] border border-[#E5EFE8] text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setForm({ ...form, frontCardUploaded: !form.frontCardUploaded })}
                className={`h-11 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer ${
                  form.frontCardUploaded
                    ? 'bg-[#E5EFE8] border-[#355C50] text-[#355C50]'
                    : 'bg-[#FAF9F6] border-[#E5EFE8] text-[#527D69]'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{form.frontCardUploaded ? 'Front Uploaded' : 'Front Card'}</span>
              </button>
              <button
                type="button"
                onClick={() => setForm({ ...form, backCardUploaded: !form.backCardUploaded })}
                className={`h-11 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer ${
                  form.backCardUploaded
                    ? 'bg-[#E5EFE8] border-[#355C50] text-[#355C50]'
                    : 'bg-[#FAF9F6] border-[#E5EFE8] text-[#527D69]'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{form.backCardUploaded ? 'Back Uploaded' : 'Back Card'}</span>
              </button>
            </div>
          </Card>

          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-[#355C50] text-[#FAF9F6] text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
          >
            {saved ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Submitted for Verification</span>
              </>
            ) : (
              <span>Save Insurance Details</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
