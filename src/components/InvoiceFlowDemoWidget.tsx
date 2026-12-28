import React, { useState, useMemo } from 'react';
import {
  AlertCircle,
  Ban,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  FileText,
  Github,
  Mail,
  Pause,
  Play,
  Plus,
  Search,
  Send,
  Sparkles,
  Trash2,
} from 'lucide-react';

type InvoiceStatus = 'DRAFT' | 'SENT' | 'PARTIALLY_PAID' | 'PAID' | 'OVERDUE' | 'VOID';
type Frequency = 'WEEKLY' | 'MONTHLY' | 'QUARTERLY';

interface Client {
  id: string;
  name: string;
  email: string;
  state: string;
  gstin: string;
}

interface LineItem {
  id: string;
  description: string;
  quantity: number;
  rateRupees: number;
  discountRupees: number;
  gstRate: number;
}

interface PaymentRecord {
  id: string;
  amountPaise: number;
  method: 'stripe' | 'bank_transfer';
  eventId: string;
  paidAt: string;
}

interface Invoice {
  id: string;
  number: string;
  clientId: string;
  status: InvoiceStatus;
  issueDate: string;
  dueDate: string;
  notes: string;
  items: LineItem[];
  subtotalPaise: number;
  discountTotalPaise: number;
  cgstPaise: number;
  sgstPaise: number;
  igstPaise: number;
  totalPaise: number;
  amountPaidPaise: number;
  publicToken: string;
  payments: PaymentRecord[];
}

interface RecurringSchedule {
  id: string;
  clientId: string;
  frequency: Frequency;
  nextRunAt: string;
  active: boolean;
  description: string;
  rateRupees: number;
  gstRate: number;
}

const BUSINESS_PROFILE = {
  name: 'Bhavneet Digital Studio',
  state: 'Uttar Pradesh',
  gstin: '09AABCB1234F1Z5',
};

const CLIENTS: Client[] = [
  {
    id: 'c-rahul',
    name: 'Rahul Verma Design',
    email: 'rahul@vermastudio.in',
    state: 'Uttar Pradesh',
    gstin: '09AAACR5512H1Z8',
  },
  {
    id: 'c-ananya',
    name: 'Ananya Tech Solutions',
    email: 'billing@ananyatech.in',
    state: 'Uttar Pradesh',
    gstin: '09AABCA8841K1Z2',
  },
  {
    id: 'c-priya',
    name: 'Priya Retail Pvt Ltd',
    email: 'accounts@priyaretail.in',
    state: 'Maharashtra',
    gstin: '27AADCP9021M1Z4',
  },
  {
    id: 'c-kiran',
    name: 'Kiran Cloud Labs',
    email: 'finance@kirancloud.io',
    state: 'Karnataka',
    gstin: '29AABCK3319N1Z9',
  },
];

const computeGstTotals = (businessState: string, clientState: string, items: LineItem[]) => {
  const isIntraState = businessState.trim().toLowerCase() === clientState.trim().toLowerCase();
  let subtotalPaise = 0;
  let discountTotalPaise = 0;
  let totalTaxPaise = 0;

  const computedLines = items.map((item) => {
    const qty = Math.max(0, Math.round(item.quantity));
    const ratePaise = Math.max(0, Math.round(item.rateRupees * 100));
    const discountPaise = Math.max(0, Math.round(item.discountRupees * 100));
    const lineGross = qty * ratePaise;
    const taxablePaise = Math.max(0, lineGross - discountPaise);
    const taxPaise = Math.round((taxablePaise * item.gstRate) / 100);

    subtotalPaise += lineGross;
    discountTotalPaise += Math.min(lineGross, discountPaise);
    totalTaxPaise += taxPaise;

    return { ...item, taxablePaise, taxPaise, lineTotalPaise: taxablePaise + taxPaise };
  });

  const cgstPaise = isIntraState ? Math.floor(totalTaxPaise / 2) : 0;
  const sgstPaise = isIntraState ? totalTaxPaise - cgstPaise : 0;
  const igstPaise = isIntraState ? 0 : totalTaxPaise;
  const totalPaise = subtotalPaise - discountTotalPaise + totalTaxPaise;

  return {
    isIntraState,
    computedLines,
    subtotalPaise,
    discountTotalPaise,
    cgstPaise,
    sgstPaise,
    igstPaise,
    totalPaise,
  };
};

const formatINR = (paise: number) =>
  `₹${(paise / 100).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const makeInvoiceFromItems = (
  seq: number,
  clientId: string,
  items: LineItem[],
  status: InvoiceStatus,
  issueDate: string,
  dueDate: string,
  notes: string,
  amountPaidPaise = 0,
  payments: PaymentRecord[] = []
): Invoice => {
  const client = CLIENTS.find((c) => c.id === clientId) || CLIENTS[0];
  const totals = computeGstTotals(BUSINESS_PROFILE.state, client.state, items);
  return {
    id: `inv-${seq}-${Date.now()}`,
    number: `INV-2026-${String(seq).padStart(4, '0')}`,
    clientId,
    status,
    issueDate,
    dueDate,
    notes,
    items,
    subtotalPaise: totals.subtotalPaise,
    discountTotalPaise: totals.discountTotalPaise,
    cgstPaise: totals.cgstPaise,
    sgstPaise: totals.sgstPaise,
    igstPaise: totals.igstPaise,
    totalPaise: totals.totalPaise,
    amountPaidPaise,
    publicToken: `tok_${Math.random().toString(36).slice(2, 10)}`,
    payments,
  };
};

const INITIAL_INVOICES: Invoice[] = [
  makeInvoiceFromItems(
    1,
    'c-rahul',
    [{ id: 'l1', description: 'UI/UX Landing Page Design', quantity: 5, rateRupees: 1000, discountRupees: 0, gstRate: 18 }],
    'PAID',
    '2026-01-12',
    '2026-01-27',
    'Thank you for working with Bhavneet Digital Studio.',
    590000,
    [{ id: 'p1', amountPaise: 590000, method: 'stripe', eventId: 'evt_3Qa8L1xYz', paidAt: '2026-01-18' }]
  ),
  makeInvoiceFromItems(
    2,
    'c-priya',
    [{ id: 'l2', description: 'Full-Stack Storefront API Sprint', quantity: 2, rateRupees: 12000, discountRupees: 1000, gstRate: 18 }],
    'PARTIALLY_PAID',
    '2026-02-04',
    '2026-02-19',
    '50% advance received via Stripe Checkout.',
    1357000,
    [{ id: 'p2', amountPaise: 1357000, method: 'stripe', eventId: 'evt_3Qb4M9kLp', paidAt: '2026-02-06' }]
  ),
  makeInvoiceFromItems(
    3,
    'c-kiran',
    [{ id: 'l3', description: 'Cloud Observability Setup', quantity: 1, rateRupees: 18000, discountRupees: 0, gstRate: 18 }],
    'OVERDUE',
    '2026-01-20',
    '2026-02-04',
    'Net 15 terms. Reminder cron enabled.'
  ),
  makeInvoiceFromItems(
    4,
    'c-ananya',
    [{ id: 'l4', description: 'React Dashboard Optimization', quantity: 8, rateRupees: 1250, discountRupees: 500, gstRate: 18 }],
    'SENT',
    '2026-02-15',
    '2026-03-02',
    'Pay securely via the public invoice link.'
  ),
];

const INITIAL_RECURRING: RecurringSchedule[] = [
  {
    id: 'rec-1',
    clientId: 'c-rahul',
    frequency: 'MONTHLY',
    nextRunAt: '2026-03-01',
    active: true,
    description: 'Monthly Maintenance Retainer',
    rateRupees: 15000,
    gstRate: 18,
  },
  {
    id: 'rec-2',
    clientId: 'c-kiran',
    frequency: 'QUARTERLY',
    nextRunAt: '2026-04-01',
    active: true,
    description: 'Quarterly Telemetry Audit',
    rateRupees: 24000,
    gstRate: 18,
  },
  {
    id: 'rec-3',
    clientId: 'c-priya',
    frequency: 'WEEKLY',
    nextRunAt: '2026-02-28',
    active: false,
    description: 'Weekly Feature QA Support',
    rateRupees: 6000,
    gstRate: 18,
  },
];

const STATUS_META: Record<InvoiceStatus, { label: string; className: string }> = {
  DRAFT: { label: 'Draft', className: 'text-[#6B6760] bg-[#EFEAE1] border-[#DDD5C7]' },
  SENT: { label: 'Sent', className: 'text-[#4F5D75] bg-[#4F5D75]/10 border-[#4F5D75]/25' },
  PARTIALLY_PAID: { label: 'Partially Paid', className: 'text-[#8C6830] bg-[#8C6830]/10 border-[#8C6830]/25' },
  PAID: { label: 'Paid', className: 'text-[#3B6B56] bg-[#3B6B56]/10 border-[#3B6B56]/25' },
  OVERDUE: { label: 'Overdue', className: 'text-[#8F4D3F] bg-[#8F4D3F]/10 border-[#8F4D3F]/25' },
  VOID: { label: 'Void', className: 'text-[#6B6760] bg-[#F6F3EE] border-[#E5E0D8] line-through' },
};

const AI_PRESETS = [
  'Rahul ko 5 hours design work ka 5000 ka invoice bhejo',
  'Invoice Priya for 3 days API integration at 4500 per day with 18% GST',
  'Bill Kiran 2 sprints cloud setup at 9000 each with 12% GST',
];

export const InvoiceFlowDemoWidget: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'editor' | 'invoices' | 'analytics'>('editor');
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [nextSeq, setNextSeq] = useState<number>(5);
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string>(INITIAL_INVOICES[1].id);

  const [aiPrompt, setAiPrompt] = useState<string>(AI_PRESETS[0]);
  const [aiMessage, setAiMessage] = useState<string>('');
  const [clientId, setClientId] = useState<string>(CLIENTS[0].id);
  const [dueDate, setDueDate] = useState<string>('2026-03-15');
  const [notes, setNotes] = useState<string>('Thank you for your business. Payment due within 15 days.');
  const [items, setItems] = useState<LineItem[]>([
    { id: 'item-1', description: 'Design work', quantity: 5, rateRupees: 1000, discountRupees: 0, gstRate: 18 },
  ]);

  const [statusFilter, setStatusFilter] = useState<'ALL' | InvoiceStatus>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [reminderTone, setReminderTone] = useState<'friendly' | 'firm'>('friendly');
  const [generatedReminder, setGeneratedReminder] = useState<string>('');
  const [feedback, setFeedback] = useState<string>('');

  const [schedules, setSchedules] = useState<RecurringSchedule[]>(INITIAL_RECURRING);

  const flashFeedback = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(''), 3200);
  };

  const selectedClient = useMemo(
    () => CLIENTS.find((c) => c.id === clientId) || CLIENTS[0],
    [clientId]
  );

  const editorTotals = useMemo(
    () => computeGstTotals(BUSINESS_PROFILE.state, selectedClient.state, items),
    [selectedClient.state, items]
  );

  const handleParseWithAI = (promptOverride?: string) => {
    const raw = (promptOverride ?? aiPrompt).trim();
    if (!raw) return;
    const lower = raw.toLowerCase();

    const matchedClient = CLIENTS.find((c) =>
      lower.includes(c.name.split(' ')[0].toLowerCase())
    );
    if (matchedClient) {
      setClientId(matchedClient.id);
    }

    const qtyMatch = raw.match(/(\d+)\s*(hour|hours|hr|hrs|day|days|sprint|sprints|unit|units|item|items)/i);
    const qty = qtyMatch ? Math.max(1, parseInt(qtyMatch[1], 10)) : 1;

    const gstMatch = raw.match(/(\d{1,2})\s*%\s*gst/i);
    const gstRate =
      gstMatch && [0, 5, 12, 18, 28].includes(Number(gstMatch[1])) ? Number(gstMatch[1]) : 18;

    const atMatch = raw.match(/(?:at|@)\s*₹?\s*(\d[\d,]*)/i);
    const kaTotalMatch = raw.match(/ka\s*₹?\s*(\d[\d,]*)\s*ka/i);
    let rateRupees = 1000;
    if (atMatch) {
      rateRupees = Number(atMatch[1].replace(/,/g, ''));
    } else if (kaTotalMatch) {
      const totalAmt = Number(kaTotalMatch[1].replace(/,/g, ''));
      rateRupees = Math.round(totalAmt / qty);
    } else {
      const nums = raw.match(/\d[\d,]*/g)?.map((n) => Number(n.replace(/,/g, ''))) || [];
      const bigNum = nums.find((n) => n >= 100);
      if (bigNum) rateRupees = Math.round(bigNum / qty);
    }

    let desc = 'Consulting Services';
    if (lower.includes('design')) desc = 'Design work';
    else if (lower.includes('api')) desc = 'API integration';
    else if (lower.includes('cloud')) desc = 'Cloud setup';
    else if (lower.includes('frontend')) desc = 'Frontend development';
    else if (lower.includes('seo')) desc = 'SEO optimization';

    setItems([
      {
        id: `ai-${Date.now()}`,
        description: desc,
        quantity: qty,
        rateRupees,
        discountRupees: 0,
        gstRate,
      },
    ]);
    setAiMessage(
      `Draft pre-filled: ${matchedClient ? matchedClient.name : selectedClient.name} · ${qty} × ₹${rateRupees.toLocaleString('en-IN')} (${gstRate}% GST)`
    );
  };

  const handleAddLineItem = () => {
    setItems((prev) => [
      ...prev,
      { id: `li-${Date.now()}`, description: '', quantity: 1, rateRupees: 0, discountRupees: 0, gstRate: 18 },
    ]);
  };

  const handleUpdateItem = (id: string, patch: Partial<LineItem>) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const handleRemoveItem = (id: string) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCreateInvoice = (initialStatus: 'DRAFT' | 'SENT') => {
    const validItems = items.filter((i) => i.description.trim() && i.quantity > 0);
    if (validItems.length === 0) {
      flashFeedback('Add at least one line item with a description and quantity.');
      return;
    }

    const newInv = makeInvoiceFromItems(
      nextSeq,
      clientId,
      validItems,
      initialStatus,
      new Date().toISOString().slice(0, 10),
      dueDate,
      notes
    );
    setInvoices((prev) => [newInv, ...prev]);
    setNextSeq((s) => s + 1);
    setSelectedInvoiceId(newInv.id);
    setActiveTab('invoices');
    flashFeedback(
      initialStatus === 'SENT'
        ? `${newInv.number} created, sent & locked (public token generated).`
        : `${newInv.number} saved as Draft.`
    );
  };

  const filteredInvoices = useMemo(() => {
    return invoices.filter((inv) => {
      const client = CLIENTS.find((c) => c.id === inv.clientId);
      const matchStatus = statusFilter === 'ALL' || inv.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchQ =
        !q ||
        inv.number.toLowerCase().includes(q) ||
        (client?.name.toLowerCase().includes(q) ?? false);
      return matchStatus && matchQ;
    });
  }, [invoices, statusFilter, searchQuery]);

  const selectedInvoice = useMemo(
    () => invoices.find((i) => i.id === selectedInvoiceId) || filteredInvoices[0] || null,
    [invoices, selectedInvoiceId, filteredInvoices]
  );

  const transitionInvoice = (
    invId: string,
    action: 'SEND' | 'PAY_PARTIAL' | 'PAY_FULL' | 'OVERDUE' | 'VOID'
  ) => {
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== invId) return inv;
        const remaining = Math.max(0, inv.totalPaise - inv.amountPaidPaise);

        if (action === 'SEND' && inv.status === 'DRAFT') {
          flashFeedback(`${inv.number} transitioned DRAFT → SENT (numbers frozen).`);
          return { ...inv, status: 'SENT' };
        }
        if (
          action === 'PAY_PARTIAL' &&
          ['SENT', 'PARTIALLY_PAID', 'OVERDUE'].includes(inv.status) &&
          remaining > 0
        ) {
          const half = Math.max(100, Math.floor(remaining / 2));
          const nextPaid = inv.amountPaidPaise + half;
          const nextStatus: InvoiceStatus = nextPaid >= inv.totalPaise ? 'PAID' : 'PARTIALLY_PAID';
          flashFeedback(`Stripe webhook processed ${formatINR(half)} → ${nextStatus}.`);
          return {
            ...inv,
            amountPaidPaise: nextPaid,
            status: nextStatus,
            payments: [
              ...inv.payments,
              {
                id: `pay-${Date.now()}`,
                amountPaise: half,
                method: 'stripe',
                eventId: `evt_${Math.random().toString(36).slice(2, 10)}`,
                paidAt: new Date().toISOString().slice(0, 10),
              },
            ],
          };
        }
        if (
          action === 'PAY_FULL' &&
          ['SENT', 'PARTIALLY_PAID', 'OVERDUE'].includes(inv.status) &&
          remaining > 0
        ) {
          flashFeedback(`Stripe webhook settled ${formatINR(remaining)} → PAID.`);
          return {
            ...inv,
            amountPaidPaise: inv.totalPaise,
            status: 'PAID',
            payments: [
              ...inv.payments,
              {
                id: `pay-${Date.now()}`,
                amountPaise: remaining,
                method: 'stripe',
                eventId: `evt_${Math.random().toString(36).slice(2, 10)}`,
                paidAt: new Date().toISOString().slice(0, 10),
              },
            ],
          };
        }
        if (action === 'OVERDUE' && ['SENT', 'PARTIALLY_PAID'].includes(inv.status)) {
          flashFeedback(`Overdue cron flagged ${inv.number} as OVERDUE.`);
          return { ...inv, status: 'OVERDUE' };
        }
        if (action === 'VOID' && ['DRAFT', 'SENT'].includes(inv.status)) {
          flashFeedback(`${inv.number} cancelled (VOID).`);
          return { ...inv, status: 'VOID' };
        }
        return inv;
      })
    );
  };

  const handleDraftReminder = (inv: Invoice) => {
    const client = CLIENTS.find((c) => c.id === inv.clientId);
    const balance = formatINR(Math.max(0, inv.totalPaise - inv.amountPaidPaise));
    const msg =
      reminderTone === 'friendly'
        ? `Subject: Friendly reminder — Invoice ${inv.number}\n\nHi ${client?.name || 'there'},\nJust a quick nudge that ${inv.number} for ${balance} was due on ${inv.dueDate}. You can pay easily via your link: https://invoiceflow-1.vercel.app/p/${inv.publicToken}.\n\nThanks,\nBhavneet Digital Studio`
        : `Subject: Action required — Overdue Invoice ${inv.number}\n\nDear ${client?.name || 'Accounts Team'},\nInvoice ${inv.number} (${balance}) is now past due since ${inv.dueDate}. Please settle the remaining balance today via https://invoiceflow-1.vercel.app/p/${inv.publicToken}.\n\nRegards,\nBhavneet Digital Studio`;
    setGeneratedReminder(msg);
  };

  const handleToggleRecurring = (id: string) => {
    setSchedules((prev) => prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s)));
  };

  const handleRunCronNow = (sched: RecurringSchedule) => {
    const newInv = makeInvoiceFromItems(
      nextSeq,
      sched.clientId,
      [
        {
          id: `cron-${Date.now()}`,
          description: `${sched.description} (${sched.frequency})`,
          quantity: 1,
          rateRupees: sched.rateRupees,
          discountRupees: 0,
          gstRate: sched.gstRate,
        },
      ],
      'DRAFT',
      new Date().toISOString().slice(0, 10),
      sched.nextRunAt,
      `Auto-generated by node-cron recurring schedule (${sched.frequency}).`
    );
    setInvoices((prev) => [newInv, ...prev]);
    setNextSeq((s) => s + 1);
    setSelectedInvoiceId(newInv.id);
    flashFeedback(`Cron generated ${newInv.number} (DRAFT) for ${sched.frequency} plan.`);
  };

  const summary = useMemo(() => {
    let revenuePaise = 0;
    let outstandingPaise = 0;
    let overduePaise = 0;

    invoices.forEach((inv) => {
      if (inv.status === 'VOID') return;
      revenuePaise += inv.amountPaidPaise;
      const balance = Math.max(0, inv.totalPaise - inv.amountPaidPaise);
      if (['SENT', 'PARTIALLY_PAID', 'OVERDUE'].includes(inv.status)) {
        outstandingPaise += balance;
      }
      if (inv.status === 'OVERDUE') {
        overduePaise += balance;
      }
    });

    return { revenuePaise, outstandingPaise, overduePaise };
  }, [invoices]);

  const monthlyBars = [
    { month: 'Oct', value: 28000 },
    { month: 'Nov', value: 42000 },
    { month: 'Dec', value: 36500 },
    { month: 'Jan', value: 51200 },
    { month: 'Feb', value: Math.max(20000, Math.round(summary.revenuePaise / 100) + 18000) },
  ];
  const maxBar = Math.max(...monthlyBars.map((b) => b.value), 1);

  return (
    <div className="bg-[#FBF9F6] border border-[#E5E0D8] rounded-[24px] p-5 sm:p-6 space-y-6 text-[#1F1E1C]">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#E5E0D8]">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[12px] font-mono text-[#4F5D75]">
            <span>Billing SaaS Simulator</span>
            <span aria-hidden="true" className="text-[#C8C0B4]">·</span>
            <span className="text-[#6B6760]">India GST Engine (Integer Paise)</span>
          </div>
          <h3 className="text-[20px] font-semibold text-[#1F1E1C] mt-1 tracking-[-0.01em]">
            InvoiceFlow — Invoice &amp; Billing System
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="https://invoiceflow-1.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#4F5D75] hover:bg-[#435066] text-white text-[13px] font-medium transition-colors whitespace-nowrap"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Live Website</span>
          </a>
          <a
            href="https://github.com/bhavneetkapasiya23-web/Invoice-Flow-"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F6F3EE] hover:bg-[#EDE8E0] text-[#1F1E1C] border border-[#E5E0D8] text-[13px] font-medium transition-colors whitespace-nowrap"
          >
            <Github className="w-3.5 h-3.5" />
            <span>Source Code</span>
          </a>
        </div>
      </div>

      {/* Inline Feedback */}
      {feedback && (
        <div className="px-4 py-2.5 rounded-xl bg-[#4F5D75]/[0.08] border border-[#4F5D75]/25 text-[#1F1E1C] text-[12px] font-mono flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-[#4F5D75]" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Workspace Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F6F3EE] rounded-full border border-[#E5E0D8] w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('editor')}
          className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'editor'
              ? 'bg-[#4F5D75] text-white'
              : 'text-[#6B6760] hover:text-[#1F1E1C]'
          }`}
        >
          1. AI Draft &amp; GST
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('invoices')}
          className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'invoices'
              ? 'bg-[#4F5D75] text-white'
              : 'text-[#6B6760] hover:text-[#1F1E1C]'
          }`}
        >
          2. Invoices ({invoices.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('analytics')}
          className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
            activeTab === 'analytics'
              ? 'bg-[#4F5D75] text-white'
              : 'text-[#6B6760] hover:text-[#1F1E1C]'
          }`}
        >
          3. Recurring &amp; Analytics
        </button>
      </div>

      {/* TAB 1: Editor */}
      {activeTab === 'editor' && (
        <div className="space-y-5">
          <div className="bg-[#F6F3EE] border border-[#E5E0D8] rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[13px] font-semibold text-[#1F1E1C] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#4F5D75]" />
                <span>Create Draft with AI (English or Hinglish)</span>
              </span>
              <span className="text-[11px] font-mono text-[#6B6760]">POST /ai/invoice-draft</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleParseWithAI()}
                placeholder='e.g. "Rahul ko 5 hours design work ka 5000 ka invoice bhejo"'
                className="flex-1 px-4 py-2.5 rounded-full bg-[#FBF9F6] border border-[#E5E0D8] text-[13px] text-[#1F1E1C] placeholder:text-[#6B6760]/70 focus:outline-none focus:border-[#4F5D75]"
              />
              <button
                type="button"
                onClick={() => handleParseWithAI()}
                className="px-4 py-2.5 rounded-full bg-[#4F5D75] hover:bg-[#435066] text-white text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Pre-fill Draft</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {AI_PRESETS.map((preset) => (
                <button
                  type="button"
                  key={preset}
                  onClick={() => {
                    setAiPrompt(preset);
                    handleParseWithAI(preset);
                  }}
                  className="text-[11px] font-mono text-[#6B6760] hover:text-[#1F1E1C] bg-[#FBF9F6] border border-[#E5E0D8] hover:border-[#4F5D75] rounded-full px-3 py-1 transition-colors cursor-pointer text-left"
                >
                  {preset}
                </button>
              ))}
            </div>

            {aiMessage && (
              <p className="text-[12px] font-mono text-[#4F5D75]">{aiMessage}</p>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8 bg-[#F6F3EE] border border-[#E5E0D8] rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[12px] font-medium text-[#6B6760] block mb-1">
                    Client (Business state: {BUSINESS_PROFILE.state})
                  </label>
                  <select
                    value={clientId}
                    onChange={(e) => setClientId(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-full bg-[#FBF9F6] border border-[#E5E0D8] text-[13px] text-[#1F1E1C] focus:outline-none focus:border-[#4F5D75]"
                  >
                    {CLIENTS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.state})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[12px] font-medium text-[#6B6760] block mb-1">
                    Due Date (#INV-2026-{String(nextSeq).padStart(4, '0')})
                  </label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-full bg-[#FBF9F6] border border-[#E5E0D8] text-[13px] text-[#1F1E1C] focus:outline-none focus:border-[#4F5D75] font-mono"
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-[#1F1E1C]">Line Items</span>
                  <button
                    type="button"
                    onClick={handleAddLineItem}
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-[#4F5D75] hover:underline cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Item</span>
                  </button>
                </div>

                {items.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-12 gap-2 items-center bg-[#FBF9F6] border border-[#E5E0D8] rounded-xl p-2.5"
                  >
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => handleUpdateItem(item.id, { description: e.target.value })}
                      placeholder="Description"
                      className="col-span-12 sm:col-span-4 px-2.5 py-1.5 rounded-lg bg-[#F6F3EE] border border-[#E5E0D8] text-[13px] text-[#1F1E1C] focus:outline-none focus:border-[#4F5D75]"
                    />
                    <input
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={(e) => handleUpdateItem(item.id, { quantity: Number(e.target.value) })}
                      title="Quantity"
                      className="col-span-3 sm:col-span-2 px-2 py-1.5 rounded-lg bg-[#F6F3EE] border border-[#E5E0D8] text-[12px] text-[#1F1E1C] font-mono tabular-nums focus:outline-none"
                    />
                    <input
                      type="number"
                      min={0}
                      value={item.rateRupees}
                      onChange={(e) => handleUpdateItem(item.id, { rateRupees: Number(e.target.value) })}
                      title="Rate (₹)"
                      placeholder="Rate ₹"
                      className="col-span-4 sm:col-span-2 px-2 py-1.5 rounded-lg bg-[#F6F3EE] border border-[#E5E0D8] text-[12px] text-[#1F1E1C] font-mono tabular-nums focus:outline-none"
                    />
                    <input
                      type="number"
                      min={0}
                      value={item.discountRupees}
                      onChange={(e) =>
                        handleUpdateItem(item.id, { discountRupees: Number(e.target.value) })
                      }
                      title="Discount (₹)"
                      placeholder="Disc ₹"
                      className="col-span-3 sm:col-span-1 px-1.5 py-1.5 rounded-lg bg-[#F6F3EE] border border-[#E5E0D8] text-[12px] text-[#1F1E1C] font-mono tabular-nums focus:outline-none"
                    />
                    <select
                      value={item.gstRate}
                      onChange={(e) => handleUpdateItem(item.id, { gstRate: Number(e.target.value) })}
                      className="col-span-2 sm:col-span-2 px-1.5 py-1.5 rounded-lg bg-[#F6F3EE] border border-[#E5E0D8] text-[12px] text-[#1F1E1C] font-mono focus:outline-none"
                    >
                      {[0, 5, 12, 18, 28].map((r) => (
                        <option key={r} value={r}>
                          {r}% GST
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(item.id)}
                      disabled={items.length <= 1}
                      className="col-span-12 sm:col-span-1 flex items-center justify-end sm:justify-center text-[#6B6760] hover:text-[#8F4D3F] disabled:opacity-30 cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div>
                <label className="text-[12px] font-medium text-[#6B6760] block mb-1">
                  Invoice Notes
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-full bg-[#FBF9F6] border border-[#E5E0D8] text-[13px] text-[#1F1E1C] focus:outline-none focus:border-[#4F5D75]"
                />
              </div>
            </div>

            {/* Live GST Breakup */}
            <div className="lg:col-span-4 bg-[#F6F3EE] border border-[#E5E0D8] rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-2">
                  <span className="text-[14px] font-semibold text-[#1F1E1C]">Live GST Breakup</span>
                  <span className="text-[11px] font-mono font-semibold text-[#4F5D75]">
                    {editorTotals.isIntraState ? 'CGST + SGST' : 'IGST'}
                  </span>
                </div>

                <div className="text-[12px] text-[#6B6760]">
                  {BUSINESS_PROFILE.state} → {selectedClient.state} (
                  {editorTotals.isIntraState ? 'Same state' : 'Inter-state'})
                </div>

                <div className="space-y-2 text-[13px] font-mono tabular-nums pt-1">
                  <div className="flex justify-between">
                    <span className="text-[#6B6760]">Subtotal</span>
                    <span className="text-[#1F1E1C]">{formatINR(editorTotals.subtotalPaise)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B6760]">Discount</span>
                    <span className="text-[#8F4D3F]">
                      − {formatINR(editorTotals.discountTotalPaise)}
                    </span>
                  </div>
                  {editorTotals.isIntraState ? (
                    <>
                      <div className="flex justify-between">
                        <span className="text-[#6B6760]">CGST (50%)</span>
                        <span className="text-[#1F1E1C]">{formatINR(editorTotals.cgstPaise)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6B6760]">SGST (50%)</span>
                        <span className="text-[#1F1E1C]">{formatINR(editorTotals.sgstPaise)}</span>
                      </div>
                    </>
                  ) : (
                    <div className="flex justify-between">
                      <span className="text-[#6B6760]">IGST (100%)</span>
                      <span className="text-[#1F1E1C]">{formatINR(editorTotals.igstPaise)}</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-2.5 border-t border-[#E5E0D8] text-[15px] font-semibold">
                    <span className="text-[#1F1E1C]">Grand Total</span>
                    <span className="text-[#4F5D75]">{formatINR(editorTotals.totalPaise)}</span>
                  </div>
                </div>

                <p className="text-[11px] text-[#6B6760] leading-relaxed">
                  Computed in integer paise ({editorTotals.totalPaise} paise) with per-line tax
                  rounding. Simplified demo GST model.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleCreateInvoice('DRAFT')}
                  className="py-2.5 px-3 rounded-full bg-[#FBF9F6] hover:bg-[#EDE8E0] text-[#1F1E1C] border border-[#E5E0D8] text-[13px] font-medium transition-colors cursor-pointer"
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  onClick={() => handleCreateInvoice('SENT')}
                  className="py-2.5 px-3 rounded-full bg-[#4F5D75] hover:bg-[#435066] text-white text-[13px] font-medium transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Invoices & Status Machine */}
      {activeTab === 'invoices' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 bg-[#F6F3EE] border border-[#E5E0D8] rounded-2xl overflow-hidden flex flex-col">
            <div className="p-4 border-b border-[#E5E0D8] space-y-3">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#6B6760] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search invoice # or client..."
                  className="w-full pl-9 pr-3 py-2 rounded-full bg-[#FBF9F6] border border-[#E5E0D8] text-[13px] text-[#1F1E1C] placeholder:text-[#6B6760]/70 focus:outline-none focus:border-[#4F5D75]"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(['ALL', 'DRAFT', 'SENT', 'PARTIALLY_PAID', 'PAID', 'OVERDUE', 'VOID'] as const).map(
                  (st) => (
                    <button
                      type="button"
                      key={st}
                      onClick={() => setStatusFilter(st)}
                      className={`px-3 py-1 rounded-full text-[11px] font-mono transition-colors cursor-pointer ${
                        statusFilter === st
                          ? 'bg-[#4F5D75] text-white'
                          : 'bg-[#FBF9F6] text-[#6B6760] hover:text-[#1F1E1C] border border-[#E5E0D8]'
                      }`}
                    >
                      {st === 'ALL' ? 'All' : STATUS_META[st].label}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="divide-y divide-[#E5E0D8] max-h-80 overflow-y-auto">
              {filteredInvoices.length === 0 ? (
                <div className="p-8 text-center text-[13px] text-[#6B6760]">
                  No invoices match your filter.
                </div>
              ) : (
                filteredInvoices.map((inv) => {
                  const client = CLIENTS.find((c) => c.id === inv.clientId);
                  const meta = STATUS_META[inv.status];
                  const isSelected = selectedInvoice?.id === inv.id;

                  return (
                    <button
                      type="button"
                      key={inv.id}
                      onClick={() => {
                        setSelectedInvoiceId(inv.id);
                        setGeneratedReminder('');
                      }}
                      className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#4F5D75]/[0.08]' : 'hover:bg-[#FBF9F6]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[13px] font-semibold text-[#1F1E1C]">
                            {inv.number}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full border text-[10px] font-mono ${meta.className}`}
                          >
                            {meta.label}
                          </span>
                        </div>
                        <div className="text-[12px] text-[#6B6760] truncate mt-0.5">
                          {client?.name} · Due {inv.dueDate}
                        </div>
                      </div>
                      <div className="text-right font-mono tabular-nums shrink-0">
                        <div className="text-[13px] font-semibold text-[#1F1E1C]">
                          {formatINR(inv.totalPaise)}
                        </div>
                        <div className="text-[11px] text-[#6B6760]">
                          Paid {formatINR(inv.amountPaidPaise)}
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Public Preview & Actions */}
          <div className="lg:col-span-5 bg-[#F6F3EE] border border-[#E5E0D8] rounded-2xl p-4 sm:p-5 space-y-4">
            {!selectedInvoice ? (
              <div className="py-12 text-center text-[13px] text-[#6B6760]">
                Select an invoice to inspect its preview and status transitions.
              </div>
            ) : (
              <>
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#E5E0D8]">
                  <div>
                    <div className="text-[11px] font-mono text-[#6B6760]">
                      Public Token: {selectedInvoice.publicToken}
                    </div>
                    <h4 className="text-[16px] font-semibold text-[#1F1E1C] font-mono">
                      {selectedInvoice.number}
                    </h4>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full border text-[11px] font-mono font-medium ${STATUS_META[selectedInvoice.status].className}`}
                  >
                    {STATUS_META[selectedInvoice.status].label}
                  </span>
                </div>

                <div className="bg-[#FBF9F6] border border-[#E5E0D8] rounded-xl p-3.5 space-y-1.5 text-[12px] font-mono tabular-nums relative overflow-hidden">
                  {selectedInvoice.status === 'PAID' && (
                    <div className="absolute right-3 top-2 text-[#3B6B56]/15 font-bold text-2xl rotate-[-12deg] pointer-events-none select-none">
                      PAID
                    </div>
                  )}
                  <div className="flex justify-between gap-2">
                    <span className="text-[#6B6760]">Client</span>
                    <span className="text-[#1F1E1C] truncate">
                      {CLIENTS.find((c) => c.id === selectedInvoice.clientId)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#6B6760]">Tax</span>
                    <span className="text-[#1F1E1C]">
                      {selectedInvoice.igstPaise > 0
                        ? `IGST ${formatINR(selectedInvoice.igstPaise)}`
                        : `CGST ${formatINR(selectedInvoice.cgstPaise)} + SGST ${formatINR(selectedInvoice.sgstPaise)}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6B6760]">Total</span>
                    <span className="text-[#1F1E1C] font-semibold">
                      {formatINR(selectedInvoice.totalPaise)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1 border-t border-[#E5E0D8]">
                    <span className="text-[#6B6760]">Balance Due</span>
                    <span className="text-[#4F5D75] font-semibold">
                      {formatINR(
                        Math.max(0, selectedInvoice.totalPaise - selectedInvoice.amountPaidPaise)
                      )}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedInvoice.status === 'DRAFT' && (
                    <button
                      type="button"
                      onClick={() => transitionInvoice(selectedInvoice.id, 'SEND')}
                      className="px-3.5 py-2 rounded-full bg-[#4F5D75] hover:bg-[#435066] text-white text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Send &amp; Lock</span>
                    </button>
                  )}

                  {['SENT', 'PARTIALLY_PAID', 'OVERDUE'].includes(selectedInvoice.status) && (
                    <>
                      <button
                        type="button"
                        onClick={() => transitionInvoice(selectedInvoice.id, 'PAY_PARTIAL')}
                        className="px-3.5 py-2 rounded-full bg-[#FBF9F6] hover:bg-[#EDE8E0] text-[#8C6830] border border-[#D8C7A8] text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <CreditCard className="w-3.5 h-3.5" />
                        <span>Pay 50%</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => transitionInvoice(selectedInvoice.id, 'PAY_FULL')}
                        className="px-3.5 py-2 rounded-full bg-[#3B6B56] hover:bg-[#315A48] text-white text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Settle Full</span>
                      </button>
                    </>
                  )}

                  {['SENT', 'PARTIALLY_PAID'].includes(selectedInvoice.status) && (
                    <button
                      type="button"
                      onClick={() => transitionInvoice(selectedInvoice.id, 'OVERDUE')}
                      className="px-3.5 py-2 rounded-full bg-[#FBF9F6] hover:bg-[#EDE8E0] text-[#8F4D3F] border border-[#D7BEB7] text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>Overdue</span>
                    </button>
                  )}

                  {['DRAFT', 'SENT'].includes(selectedInvoice.status) && (
                    <button
                      type="button"
                      onClick={() => transitionInvoice(selectedInvoice.id, 'VOID')}
                      className="px-3.5 py-2 rounded-full bg-[#FBF9F6] hover:bg-[#EDE8E0] text-[#6B6760] border border-[#E5E0D8] text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Ban className="w-3.5 h-3.5" />
                      <span>Void</span>
                    </button>
                  )}
                </div>

                {['OVERDUE', 'SENT', 'PARTIALLY_PAID'].includes(selectedInvoice.status) && (
                  <div className="pt-3 border-t border-[#E5E0D8] space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[12px] font-medium text-[#1F1E1C] flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#4F5D75]" />
                        <span>AI Reminder</span>
                      </span>
                      <div className="flex items-center gap-1">
                        {(['friendly', 'firm'] as const).map((tone) => (
                          <button
                            type="button"
                            key={tone}
                            onClick={() => setReminderTone(tone)}
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono capitalize cursor-pointer ${
                              reminderTone === tone
                                ? 'bg-[#4F5D75] text-white'
                                : 'bg-[#FBF9F6] text-[#6B6760] border border-[#E5E0D8]'
                            }`}
                          >
                            {tone}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => handleDraftReminder(selectedInvoice)}
                          className="ml-1 px-2.5 py-0.5 rounded-full bg-[#FBF9F6] hover:bg-[#EDE8E0] text-[#4F5D75] text-[11px] font-mono cursor-pointer border border-[#E5E0D8]"
                        >
                          Draft
                        </button>
                      </div>
                    </div>
                    {generatedReminder && (
                      <pre className="p-3 rounded-xl bg-[#FBF9F6] border border-[#E5E0D8] text-[11px] font-mono text-[#1F1E1C] whitespace-pre-wrap leading-relaxed">
                        {generatedReminder}
                      </pre>
                    )}
                  </div>
                )}

                {selectedInvoice.payments.length > 0 && (
                  <div className="pt-3 border-t border-[#E5E0D8] space-y-1.5">
                    <div className="text-[11px] font-mono text-[#6B6760]">
                      Idempotent Stripe Payments
                    </div>
                    {selectedInvoice.payments.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between text-[11px] font-mono text-[#1F1E1C]"
                      >
                        <span className="truncate">{p.eventId}</span>
                        <span className="text-[#3B6B56] tabular-nums">
                          {formatINR(p.amountPaise)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: Analytics & Recurring */}
      {activeTab === 'analytics' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-[#F6F3EE] border border-[#E5E0D8] rounded-2xl p-4">
              <div className="text-[12px] text-[#6B6760]">Collected Revenue</div>
              <div className="text-[22px] font-semibold font-mono text-[#3B6B56] tabular-nums mt-1">
                {formatINR(summary.revenuePaise)}
              </div>
            </div>
            <div className="bg-[#F6F3EE] border border-[#E5E0D8] rounded-2xl p-4">
              <div className="text-[12px] text-[#6B6760]">Outstanding Receivables</div>
              <div className="text-[22px] font-semibold font-mono text-[#4F5D75] tabular-nums mt-1">
                {formatINR(summary.outstandingPaise)}
              </div>
            </div>
            <div className="bg-[#F6F3EE] border border-[#E5E0D8] rounded-2xl p-4">
              <div className="text-[12px] text-[#6B6760]">Overdue Balance</div>
              <div className="text-[22px] font-semibold font-mono text-[#8F4D3F] tabular-nums mt-1">
                {formatINR(summary.overduePaise)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-6 bg-[#F6F3EE] border border-[#E5E0D8] rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-[15px] font-semibold text-[#1F1E1C]">Monthly Revenue Trend</h4>
                <span className="text-[11px] font-mono text-[#6B6760]">INR</span>
              </div>
              <div className="h-44 flex items-end justify-between gap-3 pt-4">
                {monthlyBars.map((bar) => {
                  const pct = Math.max(12, Math.round((bar.value / maxBar) * 100));
                  return (
                    <div
                      key={bar.month}
                      className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
                    >
                      <span className="text-[11px] font-mono text-[#6B6760] tabular-nums">
                        ₹{(bar.value / 1000).toFixed(0)}k
                      </span>
                      <div
                        className="w-full rounded-t-lg bg-[#4F5D75]/80 hover:bg-[#4F5D75] transition-colors"
                        style={{ height: `${pct}%` }}
                      />
                      <span className="text-[12px] font-mono text-[#6B6760]">{bar.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#F6F3EE] border border-[#E5E0D8] rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-[15px] font-semibold text-[#1F1E1C] flex items-center gap-1.5">
                  <CalendarClock className="w-4 h-4 text-[#4F5D75]" />
                  <span>Recurring Cron Schedules</span>
                </h4>
                <span className="text-[11px] font-mono text-[#6B6760]">node-cron</span>
              </div>

              <div className="space-y-2.5">
                {schedules.map((sched) => {
                  const client = CLIENTS.find((c) => c.id === sched.clientId);
                  return (
                    <div
                      key={sched.id}
                      className="p-3 rounded-xl bg-[#FBF9F6] border border-[#E5E0D8] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-[13px] font-semibold text-[#1F1E1C] truncate">
                          {sched.description}
                        </div>
                        <div className="text-[11px] font-mono text-[#6B6760]">
                          {client?.name} · {sched.frequency} · Next: {sched.nextRunAt}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleToggleRecurring(sched.id)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-mono inline-flex items-center gap-1 border cursor-pointer ${
                            sched.active
                              ? 'text-[#3B6B56] border-[#3B6B56]/30 bg-[#3B6B56]/10'
                              : 'text-[#6B6760] border-[#E5E0D8] bg-[#F6F3EE]'
                          }`}
                        >
                          {sched.active ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                          {sched.active ? 'Active' : 'Paused'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRunCronNow(sched)}
                          className="px-2.5 py-1 rounded-full bg-[#F6F3EE] hover:bg-[#EDE8E0] text-[#1F1E1C] border border-[#E5E0D8] text-[11px] font-mono cursor-pointer"
                        >
                          Run Now
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Architecture Footer */}
      <div className="pt-3 border-t border-[#E5E0D8] text-[12px] font-mono text-[#6B6760] flex items-center gap-1.5">
        <FileText className="w-3.5 h-3.5 text-[#4F5D75] shrink-0" />
        <span>
          React · Express · PostgreSQL (Neon) · Prisma · Stripe · PDFKit · node-cron · OpenRouter
        </span>
      </div>
    </div>
  );
};
