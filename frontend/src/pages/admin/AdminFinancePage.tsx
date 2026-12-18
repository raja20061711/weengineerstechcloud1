import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { InvoiceItem, ClientItem } from '../../types';
import {
  CreditCard,
  Plus,
  Download,
  IndianRupee,
  Calendar,
  CheckCircle2,
  Clock,
  Building,
  AlertCircle,
  X,
  FileText,
  DollarSign,
} from 'lucide-react';

export const AdminFinancePage: React.FC = () => {
  const [invoices, setInvoices] = useState<InvoiceItem[]>([]);
  const [clients, setClients] = useState<ClientItem[]>([]);
  const [metrics, setMetrics] = useState({ totalBilled: 0, totalPaid: 0, totalOutstanding: 0, count: 0 });
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');

  // Create Invoice Modal State
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState('');
  const [projectTitle, setProjectTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [lineItems, setLineItems] = useState([
    { description: 'Enterprise Custom Software Development Services', quantity: 1, unitPrice: 250000 },
  ]);
  const [taxPercent, setTaxPercent] = useState(18);
  const [notes, setNotes] = useState('');
  const [submittingInvoice, setSubmittingInvoice] = useState(false);

  // Record Payment Modal State
  const [paymentInvoice, setPaymentInvoice] = useState<InvoiceItem | null>(null);
  const [payAmount, setPayAmount] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState('Bank Transfer');
  const [transactionRef, setTransactionRef] = useState('');
  const [paymentNotes, setPaymentNotes] = useState('');
  const [submittingPayment, setSubmittingPayment] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [invRes, cliRes] = await Promise.all([
        api.getInvoicesAdmin({ status: statusFilter }),
        api.getClients(),
      ]);
      if (invRes.success) {
        setInvoices(invRes.invoices);
        if (invRes.metrics) setMetrics(invRes.metrics);
      }
      if (cliRes.success) setClients(cliRes.clients);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [statusFilter]);

  const handleAddLineItem = () => {
    setLineItems([...lineItems, { description: '', quantity: 1, unitPrice: 0 }]);
  };

  const handleLineItemChange = (index: number, field: string, value: any) => {
    const updated = [...lineItems];
    (updated[index] as any)[field] = value;
    setLineItems(updated);
  };

  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClientId) {
      alert('Please select a client organization.');
      return;
    }
    setSubmittingInvoice(true);
    try {
      const res = await api.createInvoiceAdmin({
        clientId: selectedClientId,
        items: lineItems,
        taxPercent,
        dueDate,
        notes,
      });
      if (res.success) {
        setIsInvoiceModalOpen(false);
        fetchData();
        alert(`Invoice issued successfully: ${res.invoice.invoiceNumber}`);
      }
    } catch (err: any) {
      alert(err.message || 'Error generating invoice');
    } finally {
      setSubmittingInvoice(false);
    }
  };

  const handleRecordPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentInvoice) return;
    setSubmittingPayment(true);
    try {
      const res = await api.recordInvoicePayment(paymentInvoice._id, {
        amount: payAmount,
        paymentMethod,
        transactionReference: transactionRef,
        notes: paymentNotes,
      });
      if (res.success) {
        setPaymentInvoice(null);
        fetchData();
        alert(`Payment of ₹${payAmount.toLocaleString('en-IN')} recorded successfully.`);
      }
    } catch (err: any) {
      alert(err.message || 'Error recording payment');
    } finally {
      setSubmittingPayment(false);
    }
  };

  // Live computed total preview for invoice form
  const subtotalPreview = lineItems.reduce((acc, it) => acc + (Number(it.quantity) || 1) * (Number(it.unitPrice) || 0), 0);
  const taxPreview = (subtotalPreview * taxPercent) / 100;
  const totalPreview = subtotalPreview + taxPreview;

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <CreditCard className="w-6 h-6 text-[#E6C875]" />
            Billing, Invoices & Financial Operations
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Generate itemized tax invoices, track corporate receivables, record payments, and download vector PDF statements.
          </p>
        </div>

        <button
          onClick={() => {
            if (clients.length > 0) setSelectedClientId(clients[0]._id);
            setIsInvoiceModalOpen(true);
          }}
          className="btn-primary text-xs py-2.5 px-4 font-semibold flex items-center gap-2 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Issue New Invoice
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] rounded-2xl border border-white/[0.08] p-5 shadow-xl backdrop-blur-xl">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Total Billed Revenue
          </span>
          <div className="text-2xl font-extrabold text-white">
            ₹{metrics.totalBilled.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">{metrics.count} Invoices Issued</span>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] rounded-2xl border border-emerald-500/20 p-5 shadow-xl backdrop-blur-xl">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400 block mb-1">
            Total Payments Collected
          </span>
          <div className="text-2xl font-extrabold text-emerald-400">
            ₹{metrics.totalPaid.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </div>
          <span className="text-[11px] text-emerald-400/80 font-semibold mt-1 block">Verified In Database</span>
        </div>

        <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] rounded-2xl border border-rose-500/20 p-5 shadow-xl backdrop-blur-xl">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-rose-400 block mb-1">
            Outstanding Receivables
          </span>
          <div className="text-2xl font-extrabold text-rose-400">
            ₹{metrics.totalOutstanding.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </div>
          <span className="text-[11px] text-rose-400/80 font-semibold mt-1 block">Pending Collection</span>
        </div>
      </div>

      {/* Invoices Table */}
      <div className="bg-gradient-to-br from-[#121626] to-[#0A0D15] rounded-2xl border border-white/[0.08] shadow-2xl backdrop-blur-xl overflow-hidden">
        {loading ? (
          <div className="p-16 text-center text-slate-400 text-xs">Loading billing statements...</div>
        ) : invoices.length === 0 ? (
          <div className="p-16 text-center text-slate-400 text-xs">
            No invoices recorded yet. Click "Issue New Invoice" to create billing statements.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-white/[0.03] border-b border-white/[0.08] text-[11px] font-mono font-bold uppercase tracking-wider text-[#E6C875]">
                <tr>
                  <th className="py-3 px-4">Invoice #</th>
                  <th className="py-3 px-4">Client Organization</th>
                  <th className="py-3 px-4">Issue & Due Date</th>
                  <th className="py-3 px-4 text-right">Total Amount</th>
                  <th className="py-3 px-4 text-right">Balance Due</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {invoices.map((inv) => (
                  <tr key={inv._id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3 px-4 font-mono font-bold text-[#E6C875]">{inv.invoiceNumber}</td>
                    <td className="py-3 px-4">
                      <div className="font-bold text-white">{inv.clientName}</div>
                      <div className="text-[11px] text-slate-400">{inv.clientEmail}</div>
                    </td>
                    <td className="py-3 px-4 text-slate-400">
                      <div>Issued: {new Date(inv.issueDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</div>
                      <div className="text-[11px] text-rose-400 font-semibold">
                        Due: {new Date(inv.dueDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-white">
                      ₹{inv.totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="py-3 px-4 text-right font-bold text-rose-400">
                      ₹{inv.balanceAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          inv.status === 'Paid'
                            ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                            : inv.status === 'Partially Paid'
                            ? 'bg-amber-500/10 text-amber-300 border border-amber-500/30'
                            : 'bg-rose-500/10 text-rose-300 border border-rose-500/30'
                        }`}
                      >
                        {inv.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {inv.status !== 'Paid' && (
                          <button
                            onClick={() => {
                              setPaymentInvoice(inv);
                              setPayAmount(inv.balanceAmount);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold text-xs hover:bg-emerald-500/25 transition-colors cursor-pointer"
                          >
                            Record Pay
                          </button>
                        )}
                        <a
                          href={api.getInvoicePdfDownloadUrl(inv._id)}
                          target="_blank"
                          rel="noreferrer"
                          className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 text-xs font-semibold inline-flex items-center gap-1 transition-all"
                        >
                          <Download className="w-3 h-3" /> PDF
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Record Payment Modal */}
      {paymentInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4">
          <div className="bg-[#0D111D] rounded-3xl border border-white/10 max-w-md w-full p-6 shadow-2xl relative text-slate-200 animate-in fade-in zoom-in-95">
            <button
              onClick={() => setPaymentInvoice(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-bold text-white text-lg mb-1">Record Payment Transaction</h3>
            <p className="text-xs text-slate-400 mb-4">
              Invoice #{paymentInvoice.invoiceNumber} &bull; Outstanding: ₹
              {paymentInvoice.balanceAmount.toLocaleString('en-IN')}
            </p>

            <form onSubmit={handleRecordPayment} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">Payment Amount (₹) *</label>
                <input
                  type="number"
                  required
                  min={1}
                  max={paymentInvoice.balanceAmount}
                  value={payAmount}
                  onChange={(e) => setPayAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl font-bold text-base text-white focus:outline-none focus:border-[#D4972C]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Payment Method</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full px-3 py-2 bg-[#121626] border border-white/10 rounded-xl font-semibold text-white focus:outline-none focus:border-[#D4972C]"
                >
                  <option value="Bank Transfer">Bank Transfer (NEFT/RTGS/IMPS)</option>
                  <option value="UPI">UPI</option>
                  <option value="Credit Card">Credit Card</option>
                  <option value="Cheque">Cheque</option>
                  <option value="Cash">Cash</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Transaction Reference / UTR Number *</label>
                <input
                  type="text"
                  required
                  value={transactionRef}
                  onChange={(e) => setTransactionRef(e.target.value)}
                  placeholder="e.g. UTR-HDFC-998822001"
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#D4972C]"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">Notes</label>
                <input
                  type="text"
                  value={paymentNotes}
                  onChange={(e) => setPaymentNotes(e.target.value)}
                  placeholder="e.g. Confirmed via Axis Bank statement"
                  className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#D4972C]"
                />
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentInvoice(null)}
                  className="px-4 py-2 font-semibold text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingPayment}
                  className="btn-primary py-2 px-5 font-semibold text-xs cursor-pointer"
                >
                  {submittingPayment ? 'Recording...' : 'Confirm Payment'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Issue Invoice Modal */}
      {isInvoiceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4 overflow-y-auto">
          <div className="bg-[#0D111D] rounded-3xl border border-white/10 max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative text-slate-200 animate-in fade-in zoom-in-95 my-8">
            <button
              onClick={() => setIsInvoiceModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-white mb-1">Issue Official Invoice</h2>
            <p className="text-xs text-slate-400 mb-5">
              Calculates GST, balance due, and generates downloadable PDF statement.
            </p>

            <form onSubmit={handleCreateInvoice} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Client Organization *</label>
                  <select
                    value={selectedClientId}
                    onChange={(e) => setSelectedClientId(e.target.value)}
                    className="w-full px-3 py-2 bg-[#121626] border border-white/10 rounded-xl font-semibold text-white focus:outline-none focus:border-[#D4972C]"
                  >
                    {clients.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.organizationName}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Payment Due Date *</label>
                  <input
                    type="date"
                    required
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#D4972C]"
                  />
                </div>
              </div>

              {/* Line Items */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-white">Itemized Deliverables / Line Items</span>
                  <button
                    type="button"
                    onClick={handleAddLineItem}
                    className="text-[#E6C875] font-semibold hover:underline cursor-pointer"
                  >
                    + Add Item
                  </button>
                </div>

                <div className="space-y-2">
                  {lineItems.map((item, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-2 bg-white/[0.03] p-2.5 rounded-xl border border-white/[0.08]">
                      <div className="col-span-6">
                        <input
                          type="text"
                          required
                          value={item.description}
                          onChange={(e) => handleLineItemChange(idx, 'description', e.target.value)}
                          placeholder="Description of engineering work / deliverable"
                          className="w-full px-2.5 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4972C]"
                        />
                      </div>
                      <div className="col-span-2">
                        <input
                          type="number"
                          required
                          min={1}
                          value={item.quantity}
                          onChange={(e) => handleLineItemChange(idx, 'quantity', e.target.value)}
                          placeholder="Qty"
                          className="w-full px-2.5 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-center text-white placeholder-slate-500 focus:outline-none focus:border-[#D4972C]"
                        />
                      </div>
                      <div className="col-span-4">
                        <input
                          type="number"
                          required
                          min={0}
                          value={item.unitPrice}
                          onChange={(e) => handleLineItemChange(idx, 'unitPrice', e.target.value)}
                          placeholder="Unit Price (₹)"
                          className="w-full px-2.5 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4972C]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Real-time Summary Card */}
              <div className="bg-white/[0.03] rounded-2xl p-4 border border-white/[0.08] space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-bold text-white">₹{subtotalPreview.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST ({taxPercent}%):</span>
                  <span className="font-bold text-white">₹{taxPreview.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-[#E6C875] pt-1 border-t border-white/10">
                  <span>Total Amount Due:</span>
                  <span>₹{totalPreview.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsInvoiceModalOpen(false)}
                  className="px-4 py-2 font-semibold text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button type="submit" disabled={submittingInvoice} className="btn-primary py-2 px-5 font-semibold cursor-pointer">
                  {submittingInvoice ? 'Generating...' : 'Issue Invoice & Generate PDF'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

