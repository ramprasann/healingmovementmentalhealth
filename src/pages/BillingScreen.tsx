import React, { useState } from 'react';
import { CreditCard, CheckCircle2, AlertTriangle, Clock, Receipt, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TopBar, Card, StatusBadge } from '../components/ui/CommonUI';
import { Invoice } from '../types';

export const BillingScreen: React.FC = () => {
  const { invoices, payInvoice } = useApp();
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [paymentStep, setPaymentStep] = useState<'list' | 'review' | 'result'>('list');
  const [outcome, setOutcome] = useState<'Paid' | 'Failed' | 'Pending'>('Paid');

  const outstanding = invoices
    .filter((i) => i.status === 'Unpaid' || i.status === 'Failed')
    .reduce((sum, i) => sum + i.amount, 0);

  const handleSimulatePay = (simOutcome: 'Paid' | 'Failed' | 'Pending') => {
    if (!selectedInvoice) return;
    const updated = payInvoice(selectedInvoice.id, simOutcome);
    setOutcome(simOutcome);
    if (updated) setSelectedInvoice(updated);
    setPaymentStep('result');
  };

  if (paymentStep === 'review' && selectedInvoice) {
    return (
      <div className="min-h-full bg-[#FAF9F6] pb-6">
        <TopBar title="Pay My Bill (Demo)" onBack={() => setPaymentStep('list')} />
        <div className="p-4 space-y-4">
          <div className="rounded-xl bg-[#E5EFE8]/60 border border-[#E5EFE8] p-3 text-xs text-[#20332B]">
            <p className="font-semibold text-[#355C50]">Simulated Payment Checkout</p>
            <p className="mt-1 text-[#527D69]">
              Configured provider: {selectedInvoice.paymentProvider}. No real payments are processed or card details collected.
            </p>
          </div>

          <Card className="space-y-3">
            <div className="flex justify-between text-xs">
              <span className="text-[#527D69]">Invoice</span>
              <span className="font-medium text-[#20332B]">{selectedInvoice.invoiceNumber}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-[#527D69]">Service</span>
              <span className="font-medium text-[#20332B]">{selectedInvoice.serviceType}</span>
            </div>
            <div className="flex justify-between text-sm pt-2 border-t border-[#E5EFE8]">
              <span className="font-semibold text-[#20332B]">Demo Amount Due</span>
              <span className="font-semibold text-[#355C50]">${selectedInvoice.amount.toFixed(2)}</span>
            </div>
          </Card>

          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={() => handleSimulatePay('Paid')}
              className="w-full h-12 rounded-xl bg-[#355C50] text-[#FAF9F6] text-sm font-semibold cursor-pointer"
            >
              Simulate Successful Payment
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleSimulatePay('Pending')}
                className="h-11 rounded-xl bg-white border border-[#E5EFE8] text-xs font-medium text-[#20332B] cursor-pointer"
              >
                Simulate Pending
              </button>
              <button
                type="button"
                onClick={() => handleSimulatePay('Failed')}
                className="h-11 rounded-xl bg-white border border-red-200 text-xs font-medium text-red-700 cursor-pointer"
              >
                Simulate Failure
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (paymentStep === 'result' && selectedInvoice) {
    return (
      <div className="min-h-full bg-[#FAF9F6] pb-6">
        <TopBar title="Payment Status" onBack={() => setPaymentStep('list')} />
        <div className="p-4">
          <Card className="text-center py-6 space-y-3">
            {outcome === 'Paid' && <CheckCircle2 className="w-11 h-11 text-[#355C50] mx-auto" />}
            {outcome === 'Pending' && <Clock className="w-11 h-11 text-amber-600 mx-auto" />}
            {outcome === 'Failed' && <AlertTriangle className="w-11 h-11 text-red-600 mx-auto" />}

            <h2 className="text-base font-semibold text-[#20332B]">
              {outcome === 'Paid'
                ? 'Demo Payment Confirmed'
                : outcome === 'Pending'
                ? 'Payment Pending'
                : 'Payment Failed'}
            </h2>
            <p className="text-xs text-[#527D69]">
              {outcome === 'Paid'
                ? `Receipt ${selectedInvoice.receiptId ?? 'RCPT-DEMO'} generated for $${selectedInvoice.amount.toFixed(2)}.`
                : outcome === 'Pending'
                ? 'Your simulated payment is pending confirmation.'
                : 'The simulated payment could not be completed. You may retry.'}
            </p>

            <div className="pt-3 space-y-2">
              {outcome === 'Failed' && (
                <button
                  type="button"
                  onClick={() => setPaymentStep('review')}
                  className="w-full h-11 rounded-xl bg-[#355C50] text-[#FAF9F6] text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retry Payment</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setPaymentStep('list')}
                className="w-full h-11 rounded-xl bg-[#E5EFE8] text-[#355C50] text-xs font-semibold cursor-pointer"
              >
                Back to Billing
              </button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-[#FAF9F6] pb-6">
      <TopBar title="Billing &amp; Pay My Bill" />
      <div className="p-4 space-y-4">
        <Card className="bg-[#355C50] text-[#FAF9F6] border-none">
          <p className="text-xs text-[#E5EFE8]">Outstanding Demo Balance</p>
          <p className="text-2xl font-semibold mt-1">${outstanding.toFixed(2)}</p>
          <p className="text-[11px] text-[#E5EFE8]/80 mt-2">
            Fictional demo amounts shown. Out-of-pocket fees are confirmed directly by the practice.
          </p>
        </Card>

        <div className="space-y-2.5">
          <h2 className="text-xs font-semibold text-[#20332B] px-1">Itemized Invoices</h2>
          {invoices.map((inv) => (
            <Card key={inv.id} className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-[#20332B]">{inv.description}</p>
                  <p className="text-[11px] text-[#527D69] mt-0.5">
                    {inv.invoiceNumber} · {inv.date}
                  </p>
                </div>
                <StatusBadge
                  status={inv.status}
                  tone={
                    inv.status === 'Paid'
                      ? 'sage'
                      : inv.status === 'Unpaid'
                      ? 'amber'
                      : inv.status === 'Failed'
                      ? 'red'
                      : 'neutral'
                  }
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#E5EFE8]">
                <span className="text-sm font-semibold text-[#20332B]">${inv.amount.toFixed(2)}</span>
                {inv.status === 'Paid' ? (
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#355C50] font-medium">
                    <Receipt className="w-3.5 h-3.5" />
                    Receipt {inv.receiptId}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedInvoice(inv);
                      setPaymentStep('review');
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#355C50] text-[#FAF9F6] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Pay Now</span>
                  </button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};
