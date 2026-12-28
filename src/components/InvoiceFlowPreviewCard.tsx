import React from 'react';
import { FileText, CheckCircle2, CreditCard, Sparkles } from 'lucide-react';

export const InvoiceFlowPreviewCard: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  return (
    <div
      className={`w-full h-full bg-[#FBF9F6] flex flex-col justify-between text-[#1F1E1C] select-none ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#4F5D75]/10 border border-[#4F5D75]/20 flex items-center justify-center text-[#4F5D75]">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[13px] font-semibold text-[#1F1E1C] leading-tight">
              InvoiceFlow
            </div>
            <div className="text-[10px] font-mono text-[#6B6760]">
              GST Billing SaaS · INV-2026-0042
            </div>
          </div>
        </div>
        <span className="text-[11px] font-mono font-semibold text-[#4F5D75] flex items-center gap-1">
          <CheckCircle2 className="w-3.5 h-3.5" />
          PAID
        </span>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-3 gap-2.5 my-3">
        <div className="bg-[#F6F3EE] border border-[#E5E0D8] rounded-xl p-2.5">
          <div className="text-[10px] font-mono text-[#6B6760]">Revenue</div>
          <div className="text-xs sm:text-sm font-mono font-semibold text-[#1F1E1C] tabular-nums mt-0.5">
            ₹4,82,500
          </div>
        </div>
        <div className="bg-[#F6F3EE] border border-[#E5E0D8] rounded-xl p-2.5">
          <div className="text-[10px] font-mono text-[#6B6760]">CGST + SGST</div>
          <div className="text-xs sm:text-sm font-mono font-semibold text-[#4F5D75] tabular-nums mt-0.5">
            ₹28,950
          </div>
        </div>
        <div className="bg-[#F6F3EE] border border-[#E5E0D8] rounded-xl p-2.5">
          <div className="text-[10px] font-mono text-[#6B6760]">Overdue</div>
          <div className="text-xs sm:text-sm font-mono font-semibold text-[#8F4D3F] tabular-nums mt-0.5">
            ₹14,160
          </div>
        </div>
      </div>

      {/* Mini Invoice Preview */}
      <div className="bg-[#F6F3EE] border border-[#E5E0D8] rounded-xl p-3 flex flex-col justify-between gap-2">
        <div className="flex items-center justify-between text-[11px] font-mono gap-2">
          <span className="text-[#6B6760] truncate">Design Sprint — 5 hrs @ ₹1,000</span>
          <span className="text-[#1F1E1C] font-semibold tabular-nums shrink-0">₹5,900.00</span>
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono text-[#6B6760] border-t border-[#E5E0D8] pt-2 gap-2">
          <span className="flex items-center gap-1 text-[#4F5D75]">
            <Sparkles className="w-3 h-3" />
            AI Draft Ready
          </span>
          <span className="flex items-center gap-1">
            <CreditCard className="w-3 h-3" />
            Idempotent Webhook
          </span>
        </div>
      </div>
    </div>
  );
};
