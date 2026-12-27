"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Building,
  Target,
  FileUp,
  Check,
  ArrowRight,
  ArrowLeft,
  Loader2,
  UploadCloud,
  ShieldCheck,
  FileSpreadsheet,
  ClipboardList,
  Download,
  CheckCircle2,
} from "lucide-react";
import { Navigation } from "@/components/shared/Navigation";
import { Footer } from "@/components/shared/Footer";
import { identifyUser, trackEvent } from "@/lib/mixpanel";

const TEMPLATE_URL = "/templates/ESRE-OS-Client-Onboarding-Pack.xlsx";

export default function OnboardingPage() {
  const [mode, setMode] = useState<"form" | "excel">("form");
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string>("");
  const [extraUploads, setExtraUploads] = useState<Record<string, string>>({});

  // Full L1-L5 Guided Form State
  const [formData, setFormData] = useState({
    companyName: "",
    industry: "",
    employees: "",
    contactName: "",
    email: "",
    // Identity & Strategy
    mission: "",
    vision: "",
    coreValues: "",
    objectives: "",
    // L1 Business Design
    revenueStreams: "",
    // L2 Core Processes & L3 Tech Stack
    coreProcesses: "",
    currentSystems: "",
    // L4 Metrics & L5 Governance
    monthlyMetrics: "",
    governanceRisks: "",
  });

  const handleNext = () => setStep((s) => Math.min(s + 1, 4));
  const handlePrev = () => setStep((s) => Math.max(s - 1, 1));

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      if (formData.email) {
        identifyUser(formData.email, {
          name: formData.contactName || formData.companyName,
          email: formData.email,
          company: formData.companyName,
          industry: formData.industry,
        });
      }
      const systemsCount = formData.currentSystems
        ? formData.currentSystems.split(/[,;\n]+/).filter((s) => s.trim()).length
        : 0;
      trackEvent("onboarding_intake_submitted", {
        industry: formData.industry || "unspecified",
        team_size: formData.employees || "unspecified",
        timeline: mode === "excel" ? "excel_workbook" : "guided_form",
        budget: "esre_os",
        systems_count: systemsCount,
      });
      setStep(4);
    }, 1200);
  };

  return (
    <main className="min-h-screen bg-[#050505] flex flex-col font-outfit selection:bg-[#22c55e]/30">
      <Navigation />

      <div className="flex-1 flex items-center justify-center pt-32 pb-20 px-6">
        <div className="w-full max-w-3xl">
          {/* Header */}
          <div className="mb-10 text-center">
            <h1 className="text-3xl md:text-4xl font-light text-white mb-4 tracking-tight">
              ESRE OS <span className="text-[#22c55e]">Client Onboarding</span>
            </h1>
            <p className="text-gray-400 font-sans max-w-2xl mx-auto">
              Choose how you want to share your company’s L1–L5 baseline: fill out the guided online form right here, or download our structured 5-tab Excel workbook and upload it once completed.
            </p>
          </div>

          {/* Dual-Mode Selector */}
          {step < 4 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              <button
                type="button"
                onClick={() => {
                  setMode("form");
                  setStep(1);
                }}
                className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 ${
                  mode === "form"
                    ? "bg-[#22c55e]/10 border-[#22c55e] text-white"
                    : "bg-white/[0.02] border-white/10 text-gray-400 hover:border-white/25"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    mode === "form" ? "bg-[#22c55e] text-black" : "bg-white/5 text-gray-400"
                  }`}
                >
                  <ClipboardList className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-medium text-white">Option 1 · Fill Online Form</div>
                  <div className="text-xs text-gray-400 font-sans mt-0.5">
                    Guided L1–L5 questions right in your browser (~10 mins)
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode("excel");
                  setStep(1);
                }}
                className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3.5 ${
                  mode === "excel"
                    ? "bg-[#22c55e]/10 border-[#22c55e] text-white"
                    : "bg-white/[0.02] border-white/10 text-gray-400 hover:border-white/25"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    mode === "excel" ? "bg-[#22c55e] text-black" : "bg-white/5 text-gray-400"
                  }`}
                >
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-medium text-white">Option 2 · Download &amp; Upload Excel</div>
                  <div className="text-xs text-gray-400 font-sans mt-0.5">
                    Download our 5-tab .xlsx workbook, fill offline &amp; upload back
                  </div>
                </div>
              </button>
            </div>
          )}

          {/* Progress Bar (Online Form Mode) */}
          {mode === "form" && (
            <div className="flex items-center justify-between mb-10 relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1px] bg-white/10 -z-10" />
              <div
                className="absolute left-0 top-1/2 -translate-y-1/2 h-[1px] bg-[#22c55e] transition-all duration-500 -z-10"
                style={{ width: `${((step - 1) / 3) * 100}%` }}
              />

              {[
                { num: 1, icon: Building, label: "Profile" },
                { num: 2, icon: Target, label: "L1 & L2" },
                { num: 3, icon: FileUp, label: "L3–L5 & Files" },
                { num: 4, icon: Check, label: "Complete" },
              ].map((s) => (
                <div key={s.num} className="flex flex-col items-center gap-3 bg-[#050505] px-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${
                      step >= s.num
                        ? "bg-[#22c55e]/10 border-[#22c55e] text-[#22c55e] shadow-[0_0_15px_rgba(34,197,94,0.2)]"
                        : "bg-white/5 border-white/10 text-gray-500"
                    }`}
                  >
                    <s.icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`text-xs uppercase tracking-widest font-mono ${
                      step >= s.num ? "text-[#22c55e]" : "text-gray-600"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Main Card Container */}
          <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl backdrop-blur-xl">
            {/* ══════ EXCEL WORKBOOK MODE ══════ */}
            {mode === "excel" && step < 4 && (
              <form onSubmit={handleSubmit} className="space-y-7 animate-in fade-in slide-in-from-bottom-4">
                <div className="border-b border-white/10 pb-5">
                  <h2 className="text-2xl font-light text-white mb-2">
                    Download &amp; Upload ESRE Onboarding Pack (.xlsx)
                  </h2>
                  <p className="text-sm text-gray-400 font-sans">
                    Ideal if you want your Finance, Operations, and Tech leads to fill in their tabs offline and upload one clean workbook.
                  </p>
                </div>

                {/* Step A: Download Card */}
                <div className="rounded-xl border border-[#22c55e]/30 bg-[#22c55e]/5 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-[#22c55e] mb-1">
                      Step 1 · Download Guided Template
                    </div>
                    <div className="text-base font-medium text-white">
                      ESRE-OS-Client-Onboarding-Pack.xlsx
                    </div>
                    <p className="text-xs text-gray-400 font-sans mt-1">
                      Includes 5 structured tabs (L1 Business Design, L2 Core Processes, L3 Tech &amp; Systems, L4 Operational Data, L5 Governance &amp; Risk) with pre-filled example rows.
                    </p>
                  </div>
                  <a
                    href={TEMPLATE_URL}
                    download="ESRE-OS-Client-Onboarding-Pack.xlsx"
                    className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#22c55e] text-black font-medium text-sm hover:bg-[#22c55e]/90 transition"
                  >
                    <Download className="w-4 h-4" />
                    Download .xlsx
                  </a>
                </div>

                {/* Step B: Contact Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-gray-400 font-sans">Company Name</label>
                    <input
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={(e) => updateField("companyName", e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#22c55e]/50 font-sans"
                      placeholder="e.g. Meridian Logistics Ltd"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-gray-400 font-sans">Work Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#22c55e]/50 font-sans"
                      placeholder="ceo@company.com"
                    />
                  </div>
                </div>

                {/* Step C: Upload Filled Workbook */}
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">
                    Step 2 · Upload Completed Workbook
                  </div>
                  <label className="border border-white/15 border-dashed rounded-xl p-7 bg-black/40 flex flex-col items-center justify-center text-center hover:border-[#22c55e]/50 hover:bg-white/[0.02] transition-colors cursor-pointer">
                    <input
                      type="file"
                      accept=".xlsx,.xls,.csv,.pdf"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setUploadedFileName(file.name);
                      }}
                    />
                    {uploadedFileName ? (
                      <>
                        <CheckCircle2 className="w-8 h-8 text-[#22c55e] mb-2" />
                        <div className="text-sm font-medium text-white">{uploadedFileName}</div>
                        <div className="text-xs text-gray-400 font-sans mt-1">
                          File attached — click to replace
                        </div>
                      </>
                    ) : (
                      <>
                        <UploadCloud className="w-8 h-8 text-gray-400 mb-2" />
                        <div className="text-sm font-medium text-white">
                          Click to upload your completed ESRE Workbook (.xlsx)
                        </div>
                        <div className="text-xs text-gray-500 font-sans mt-1">
                          Supports .xlsx, .xls, .csv, or .pdf (max 25MB)
                        </div>
                      </>
                    )}
                  </label>
                </div>

                <div className="flex items-center gap-3 bg-[#22c55e]/5 border border-[#22c55e]/20 p-4 rounded-lg">
                  <ShieldCheck className="w-5 h-5 text-[#22c55e] shrink-0" />
                  <p className="text-xs text-gray-400 font-sans">
                    All uploads are encrypted in transit &amp; at rest and protected under Crelligent’s standard Mutual NDA.
                  </p>
                </div>

                <div className="flex justify-end pt-4 border-t border-white/10">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-2 px-8 py-3 bg-[#22c55e] text-black hover:bg-[#22c55e]/90 rounded-lg font-medium text-sm transition-all disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Transmitting...
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" /> Submit ESRE Workbook
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            {/* ══════ GUIDED ONLINE FORM MODE ══════ */}
            {mode === "form" && step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                <h2 className="text-2xl font-light text-white mb-6 border-b border-white/5 pb-4">
                  Step 1 · Enterprise Profile
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400 font-sans">Company Name</label>
                    <input
                      type="text"
                      value={formData.companyName}
                      onChange={(e) => updateField("companyName", e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#22c55e]/50 font-sans"
                      placeholder="e.g. Meridian Logistics Ltd"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400 font-sans">Industry</label>
                    <input
                      type="text"
                      value={formData.industry}
                      onChange={(e) => updateField("industry", e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#22c55e]/50 font-sans"
                      placeholder="e.g. Logistics, Healthcare, Manufacturing"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400 font-sans">Headcount</label>
                    <select
                      value={formData.employees}
                      onChange={(e) => updateField("employees", e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#22c55e]/50 font-sans appearance-none"
                    >
                      <option value="">Select size...</option>
                      <option value="1-50">1 - 50</option>
                      <option value="51-200">51 - 200</option>
                      <option value="201-1000">201 - 1,000</option>
                      <option value="1000+">1,000+</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400 font-sans">Executive Contact Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#22c55e]/50 font-sans"
                      placeholder="executive@company.com"
                    />
                  </div>
                </div>
              </div>
            )}

            {mode === "form" && step === 2 && (
              <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4">
                <h2 className="text-2xl font-light text-white mb-6 border-b border-white/5 pb-4">
                  Step 2 · Mission, Vision, Goals &amp; L1–L2 Core
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400 font-sans">Mission Statement</label>
                    <textarea
                      value={formData.mission}
                      onChange={(e) => updateField("mission", e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#22c55e]/50 font-sans min-h-[82px]"
                      placeholder="Why does your organization exist?"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-gray-400 font-sans">Vision Statement</label>
                    <textarea
                      value={formData.vision}
                      onChange={(e) => updateField("vision", e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#22c55e]/50 font-sans min-h-[82px]"
                      placeholder="Where is the company headed in 5–10 years?"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-gray-400 font-sans">
                    Core Values &amp; Cultural Principles
                  </label>
                  <input
                    type="text"
                    value={formData.coreValues}
                    onChange={(e) => updateField("coreValues", e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#22c55e]/50 font-sans"
                    placeholder="e.g. Reliability First · Radical Transparency · Ownership · Customer Obsession"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-gray-400 font-sans">
                    Strategic Goals &amp; Primary Objectives (1–3 Years)
                  </label>
                  <textarea
                    value={formData.objectives}
                    onChange={(e) => updateField("objectives", e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#22c55e]/50 font-sans min-h-[82px]"
                    placeholder="List your top 3 measurable goals (e.g. revenue target, new markets, cost reduction, capital readiness)..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-gray-400 font-sans">
                    L1 · Core Revenue Streams, Products &amp; Pricing Model
                  </label>
                  <textarea
                    value={formData.revenueStreams}
                    onChange={(e) => updateField("revenueStreams", e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#22c55e]/50 font-sans min-h-[80px]"
                    placeholder="What are your top 2–3 products/services, who buys them, and how are they priced?"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-gray-400 font-sans">
                    L2 · Core Daily Processes &amp; Biggest Bottlenecks
                  </label>
                  <textarea
                    value={formData.coreProcesses}
                    onChange={(e) => updateField("coreProcesses", e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#22c55e]/50 font-sans min-h-[80px]"
                    placeholder="List your 3–5 primary workflows (e.g. Order-to-Delivery, Procurement, Client Onboarding) and where delays happen today..."
                  />
                </div>
              </div>
            )}

            {mode === "form" && step === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-4">
                  <div>
                    <h2 className="text-2xl font-light text-white">
                      Step 3 · L3–L5 Baseline &amp; Optional Files
                    </h2>
                    <p className="text-xs text-gray-400 font-sans mt-1">
                      Fill in brief summaries below — or attach our guided Excel template.
                    </p>
                  </div>
                  <a
                    href={TEMPLATE_URL}
                    download="ESRE-OS-Client-Onboarding-Pack.xlsx"
                    className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 border border-white/15 text-xs text-[#22c55e] hover:bg-white/10 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Excel Template (.xlsx)
                  </a>
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-gray-400 font-sans">
                    L3 · Current Tools, ERPs, CRMs &amp; Physical Sites
                  </label>
                  <input
                    type="text"
                    value={formData.currentSystems}
                    onChange={(e) => updateField("currentSystems", e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#22c55e]/50 font-sans"
                    placeholder="e.g. QuickBooks, Paystack, HubSpot, Excel, 2 Warehouses, 12 Generators"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-gray-400 font-sans">
                    L4 · Key Operational Metrics (Approx. Monthly Revenue, Burn, Energy/Downtime)
                  </label>
                  <textarea
                    value={formData.monthlyMetrics}
                    onChange={(e) => updateField("monthlyMetrics", e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#22c55e]/50 font-sans min-h-[76px]"
                    placeholder="Share approximate monthly revenue, active clients, or key cost/energy pain points..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-gray-400 font-sans">
                    L5 · Governance, Approval Bottlenecks &amp; Top Risks
                  </label>
                  <textarea
                    value={formData.governanceRisks}
                    onChange={(e) => updateField("governanceRisks", e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#22c55e]/50 font-sans min-h-[76px]"
                    placeholder="Where does everything still require CEO sign-off? What are your top 2–3 operational risks?"
                  />
                </div>

                <div className="space-y-3 pt-2">
                  {[
                    "Completed ESRE Onboarding Workbook (.xlsx) — Optional",
                    "Org Chart, Financials, or Core SOPs (PDF / Excel) — Optional",
                  ].map((docType) => (
                    <label
                      key={docType}
                      className="border border-white/10 border-dashed rounded-xl p-4 bg-black/30 flex items-center justify-between hover:bg-white/[0.02] transition-colors cursor-pointer"
                    >
                      <input
                        type="file"
                        accept=".xlsx,.xls,.csv,.pdf,.docx"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) setExtraUploads((prev) => ({ ...prev, [docType]: f.name }));
                        }}
                      />
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-[#22c55e]">
                          {extraUploads[docType] ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <UploadCloud className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <div className="text-sm text-white font-medium">{docType}</div>
                          <div className="text-xs text-gray-500 font-sans mt-0.5">
                            {extraUploads[docType] || "Click to attach file"}
                          </div>
                        </div>
                      </div>
                      <span className="text-[#22c55e] text-xs font-medium">
                        {extraUploads[docType] ? "Attached" : "Browse"}
                      </span>
                    </label>
                  ))}
                </div>

                <div className="flex items-center gap-3 bg-[#22c55e]/5 border border-[#22c55e]/20 p-4 rounded-lg">
                  <ShieldCheck className="w-5 h-5 text-[#22c55e] shrink-0" />
                  <p className="text-xs text-gray-400 font-sans">
                    All submissions and uploads are encrypted and protected under our standard Mutual NDA.
                  </p>
                </div>
              </div>
            )}

            {/* ══════ COMPLETE STATE (BOTH MODES) ══════ */}
            {step === 4 && (
              <div className="text-center py-12 animate-in zoom-in-95 duration-500">
                <div className="w-20 h-20 bg-[#22c55e]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10 text-[#22c55e]" />
                </div>
                <h2 className="text-3xl font-light text-white mb-4">ESRE Diagnostic Initialized</h2>
                <p className="text-gray-400 font-sans max-w-md mx-auto mb-8">
                  Your L1–L5 structural baseline has been securely received by the Crelligent Systems Architecture team. We will prepare your initial 9-dimensional ESRE Scorecard and reach out within 24 hours.
                </p>
                <Link
                  href="/esre-os"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg font-medium transition-all"
                >
                  Back to ESRE OS
                </Link>
              </div>
            )}

            {/* Navigation Buttons (Online Form Mode) */}
            {mode === "form" && step < 4 && (
              <div className="flex items-center justify-between mt-10 pt-6 border-t border-white/5">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={step === 1}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    step === 1 ? "opacity-0 pointer-events-none" : "bg-white/5 text-white hover:bg-white/10"
                  }`}
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex items-center gap-2 px-6 py-2.5 bg-[#22c55e] text-black hover:bg-[#22c55e]/90 rounded-lg font-medium text-sm transition-all"
                  >
                    Continue <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="flex items-center gap-2 px-8 py-2.5 bg-[#22c55e] text-black hover:bg-[#22c55e]/90 rounded-lg font-medium text-sm transition-all disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" /> Transmitting...
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" /> Submit Diagnostic
                      </>
                    )}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
