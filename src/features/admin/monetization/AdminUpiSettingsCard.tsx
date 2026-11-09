/**
 * AdminUpiSettingsCard.tsx
 * Admin Monetization, Pricing & Commission Domain
 */
import React from "react";
import {
  Smartphone,
  RotateCcw,
  Save,
  IndianRupee,
  Copy,
  Check,
  Tag,
  QrCode,
} from "lucide-react";
import { AdminUpiSettingsCardProps } from "./types";

export const AdminUpiSettingsCard: React.FC<AdminUpiSettingsCardProps> = ({
  upiReceiverInput,
  setUpiReceiverInput,
  merchantNameInput,
  setMerchantNameInput,
  hasUpiChanges,
  setHasUpiChanges,
  isSavingUpi,
  testQrDataUrl,
  testPlanId,
  setTestPlanId,
  plans,
  copiedUpi,
  onCopyUpi,
  onSaveUpiConfig,
  onResetUpiConfig,
}) => {
  return (
    <div className="bg-white rounded-2xl p-4 border border-indigo-200 ring-1 ring-indigo-50 shadow-xs space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-start gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-purple-50 text-[#796AEF] flex items-center justify-center shrink-0">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-900 leading-tight">
                Direct UPI Receiver & Payment QR Settings
              </h3>
              <span className="text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                0% Gateway Fee
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Change the UPI ID receiving student subscription payments. Dynamically generates real BHIM UPI QR codes on student checkouts.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
          <button
            type="button"
            onClick={onResetUpiConfig}
            className="h-8 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Reset UPI back to default"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset UPI</span>
          </button>

          <button
            type="button"
            onClick={onSaveUpiConfig}
            disabled={isSavingUpi}
            className={`h-8 px-3 rounded-lg font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs cursor-pointer ${
              hasUpiChanges
                ? "bg-[#796AEF] hover:bg-indigo-700 active:scale-95 text-white ring-2 ring-indigo-300 ring-offset-1"
                : "bg-slate-800 text-white hover:bg-slate-900"
            }`}
          >
            <Save className="w-3 h-3" />
            <span>{isSavingUpi ? "Saving..." : "Save UPI Settings"}</span>
          </button>
        </div>
      </div>

      {/* UPI Form & Live QR Preview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
        {/* UPI Form */}
        <div className="md:col-span-2 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Receiver UPI ID (VPA) <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={upiReceiverInput}
                  onChange={(e) => {
                    setUpiReceiverInput(e.target.value);
                    setHasUpiChanges(true);
                  }}
                  placeholder="e.g. yourname@oksbi or paytmqr@paytm"
                  className="w-full px-3 py-2 text-xs font-mono font-bold bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-hidden focus:border-[#796AEF] focus:bg-white transition-all pr-16"
                />
                <button
                  type="button"
                  onClick={onCopyUpi}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2 py-1 bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-lg text-[10px] font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                  title="Copy UPI ID"
                >
                  {copiedUpi ? (
                    <Check className="w-3 h-3 text-emerald-600" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>{copiedUpi ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <p className="text-[10.5px] text-slate-600 mt-1">
                Supported: Google Pay, PhonePe, Paytm, BHIM, Cred, Amazon Pay, All Bank UPI apps.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Merchant / Payee Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={merchantNameInput}
                onChange={(e) => {
                  setMerchantNameInput(e.target.value);
                  setHasUpiChanges(true);
                }}
                placeholder="e.g. Cherry AI Classroom"
                className="w-full px-3 py-2 text-xs font-medium bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-hidden focus:border-[#796AEF] focus:bg-white transition-all"
              />
              <p className="text-[10.5px] text-slate-600 mt-1">
                Displayed in the payer's banking app when the student scans the QR code.
              </p>
            </div>
          </div>

          <div className="p-3 bg-purple-50/60 rounded-xl border border-purple-100 flex items-start gap-2.5">
            <Tag className="w-4 h-4 text-[#796AEF] shrink-0 mt-0.5" />
            <div className="text-[11px] text-purple-950 space-y-0.5">
              <p className="font-bold">Instant Student Verification Pipeline:</p>
              <p className="text-purple-900/80">
                When students pay via this UPI ID, they submit their 12-digit UTR reference number on the portal. You verify it with 1-click in the <strong>"Students"</strong> tab to grant Pro access.
              </p>
            </div>
          </div>
        </div>

        {/* Live Test QR Preview Box */}
        <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200 flex flex-col items-center text-center space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
            <QrCode className="w-3.5 h-3.5 text-[#796AEF]" />
            <span>Live Dynamic Checkout Preview</span>
          </div>

          {/* Test Plan Selector */}
          <div className="w-full">
            <label className="block text-[10px] font-semibold text-slate-500 mb-1 text-left">
              Previewing Amount for:
            </label>
            <select
              value={testPlanId}
              onChange={(e) => setTestPlanId(e.target.value)}
              className="w-full text-[11px] font-semibold px-2 py-1 bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-hidden"
            >
              {plans.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} (₹{p.priceINR})
                </option>
              ))}
            </select>
          </div>

          {/* QR Container */}
          <div className="w-32 h-32 bg-white p-2 rounded-xl border border-slate-200 shadow-xs flex items-center justify-center relative">
            {testQrDataUrl ? (
              <img
                src={testQrDataUrl}
                alt="Dynamic UPI QR Preview"
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="text-[10px] text-slate-400 font-mono">Generating QR...</div>
            )}
          </div>

          <div className="text-[10.5px] text-slate-500">
            <p className="font-mono font-bold text-slate-700 truncate max-w-[200px]">
              {upiReceiverInput || "Not set"}
            </p>
            <p className="text-[9.5px] text-slate-600">Scan with any UPI App to test amount & payee</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminUpiSettingsCard;
