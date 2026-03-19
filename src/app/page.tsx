"use client";

import { useState, useCallback } from "react";

// ── Types ──────────────────────────────────────────────────────────────────

interface MessageVariant {
  type: string;
  tone: string;
  subject: string | null;
  body: string;
  charCount: number;
  tip: string;
}

type Purpose = {
  id: string;
  label: string;
  icon: string;
  description: string;
};

// ── Constants ──────────────────────────────────────────────────────────────

const PURPOSES: Purpose[] = [
  {
    id: "Sales",
    label: "Sales",
    icon: "\u{1F91D}",
    description: "Sell your product or service",
  },
  {
    id: "Recruiting",
    label: "Recruiting",
    icon: "\u{1F465}",
    description: "Hire top talent",
  },
  {
    id: "Networking",
    label: "Networking",
    icon: "\u{1F310}",
    description: "Build relationships",
  },
  {
    id: "Partnership",
    label: "Partnership",
    icon: "\u{1F91D}",
    description: "Propose collaboration",
  },
  {
    id: "Fundraising",
    label: "Fundraising",
    icon: "\u{1F4B0}",
    description: "Pitch investors",
  },
];

const TONE_COLORS: Record<string, string> = {
  warm: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  casual: "bg-green-500/20 text-green-400 border-green-500/30",
  professional: "bg-blue-500/20 text-blue-400 border-blue-500/30",
};

const TYPE_ICONS: Record<string, string> = {
  "Connection Request": "\u{1F517}",
  "First DM": "\u{1F4AC}",
  "Professional Follow-up": "\u{1F4E9}",
  InMail: "\u{2709}\u{FE0F}",
  "Engagement Comment": "\u{1F4DD}",
};

// ── Component ──────────────────────────────────────────────────────────────

export default function Home() {
  const [purpose, setPurpose] = useState<string>("");
  const [senderName, setSenderName] = useState("");
  const [senderRole, setSenderRole] = useState("");
  const [offering, setOffering] = useState("");
  const [company, setCompany] = useState("");
  const [targetName, setTargetName] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [targetCompany, setTargetCompany] = useState("");
  const [targetSummary, setTargetSummary] = useState("");
  const [messages, setMessages] = useState<MessageVariant[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const canGenerate = purpose && senderName.trim() && offering.trim();

  const handleGenerate = useCallback(async () => {
    if (!canGenerate) return;
    setLoading(true);
    setError("");
    setMessages([]);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          purpose,
          senderName,
          senderRole,
          offering,
          company,
          targetName,
          targetRole,
          targetCompany,
          targetSummary,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        return;
      }

      setMessages(data.messages || []);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [
    canGenerate,
    purpose,
    senderName,
    senderRole,
    offering,
    company,
    targetName,
    targetRole,
    targetCompany,
    targetSummary,
  ]);

  const handleCopy = useCallback(async (text: string, index: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-[#30363d] bg-[#0d1117]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#0A66C2] to-[#004182] flex items-center justify-center font-bold text-white text-sm">
              Li
            </div>
            <div>
              <h1 className="text-lg font-semibold text-[#e6edf3] leading-tight">
                LinkedInCraft
              </h1>
              <p className="text-xs text-[#8b949e]">
                AI Outreach Message Generator
              </p>
            </div>
          </div>
          <a
            href="https://github.com/maxilylm/su-linkedincraft"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#8b949e] hover:text-[#e6edf3] transition-colors"
          >
            GitHub
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        {/* Hero */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#e6edf3] mb-3 tracking-tight">
            Craft Perfect LinkedIn Messages
          </h2>
          <p className="text-[#8b949e] text-lg max-w-2xl mx-auto">
            Pick your purpose, describe your offer, add target details — get 5
            tailored message variants in seconds.
          </p>
        </div>

        {/* Step 1: Purpose */}
        <section className="mb-10">
          <StepHeader number={1} title="Choose Your Purpose" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-4">
            {PURPOSES.map((p) => (
              <button
                key={p.id}
                onClick={() => setPurpose(p.id)}
                className={`group relative p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                  purpose === p.id
                    ? "border-[#0A66C2] bg-[#0A66C2]/10 shadow-lg shadow-[#0A66C2]/10"
                    : "border-[#30363d] bg-[#161b22] hover:border-[#484f58] hover:bg-[#1c2333]"
                }`}
              >
                <span className="text-2xl block mb-2">{p.icon}</span>
                <span
                  className={`text-sm font-semibold block ${purpose === p.id ? "text-[#70b5f9]" : "text-[#e6edf3]"}`}
                >
                  {p.label}
                </span>
                <span className="text-xs text-[#8b949e] block mt-0.5">
                  {p.description}
                </span>
                {purpose === p.id && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#0A66C2] flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Step 2: Your Context */}
        <section className="mb-10">
          <StepHeader number={2} title="Your Context" />
          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <InputField
              label="Your name / role"
              placeholder="e.g. Sarah Chen, Head of Sales"
              value={senderName}
              onChange={setSenderName}
              required
            />
            <InputField
              label="Your company / product"
              placeholder="e.g. Acme Analytics"
              value={company}
              onChange={setCompany}
            />
            <InputField
              label="Your title (optional)"
              placeholder="e.g. VP of Business Development"
              value={senderRole}
              onChange={setSenderRole}
            />
            <div className="sm:col-span-2">
              <TextareaField
                label="What you're offering"
                placeholder="e.g. We help B2B SaaS companies reduce churn by 30% with predictive analytics. Currently working with 50+ companies including..."
                value={offering}
                onChange={setOffering}
                required
              />
            </div>
          </div>
        </section>

        {/* Step 3: Target Info */}
        <section className="mb-10">
          <StepHeader number={3} title="Target Info" />
          <div className="mt-4 grid sm:grid-cols-2 gap-4">
            <InputField
              label="Target's name"
              placeholder="e.g. Alex Rivera"
              value={targetName}
              onChange={setTargetName}
            />
            <InputField
              label="Target's role / title"
              placeholder="e.g. CTO"
              value={targetRole}
              onChange={setTargetRole}
            />
            <InputField
              label="Target's company"
              placeholder="e.g. TechCorp"
              value={targetCompany}
              onChange={setTargetCompany}
            />
            <div className="sm:col-span-2">
              <TextareaField
                label="Paste their LinkedIn summary (optional)"
                placeholder="Copy and paste their LinkedIn About section or headline here for more personalized messages..."
                value={targetSummary}
                onChange={setTargetSummary}
                rows={4}
              />
            </div>
          </div>
        </section>

        {/* Generate Button */}
        <div className="flex justify-center mb-12">
          <button
            onClick={handleGenerate}
            disabled={!canGenerate || loading}
            className={`relative px-8 py-3.5 rounded-xl font-semibold text-base transition-all duration-200 ${
              canGenerate && !loading
                ? "bg-gradient-to-r from-[#0A66C2] to-[#004182] text-white hover:shadow-lg hover:shadow-[#0A66C2]/25 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                : "bg-[#30363d] text-[#484f58] cursor-not-allowed"
            }`}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Generating Messages...
              </span>
            ) : (
              "Generate Messages"
            )}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-8 p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        {/* Results */}
        {messages.length > 0 && (
          <section className="animate-fade-in-up">
            <h3 className="text-2xl font-bold text-[#e6edf3] mb-6 text-center">
              Your Message Variants
            </h3>
            <div className="space-y-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className="animate-fade-in-up border border-[#30363d] bg-[#161b22] rounded-xl overflow-hidden hover:border-[#484f58] transition-colors"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  {/* Card Header */}
                  <div className="px-5 py-3 border-b border-[#30363d] flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-lg">
                        {TYPE_ICONS[msg.type] || "\u{1F4E8}"}
                      </span>
                      <span className="font-semibold text-[#e6edf3] text-sm">
                        {msg.type}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full border ${TONE_COLORS[msg.tone] || TONE_COLORS.professional}`}
                      >
                        {msg.tone}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-[#8b949e]">
                        {msg.charCount} chars
                      </span>
                      <button
                        onClick={() => handleCopy(msg.body, i)}
                        className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border border-[#30363d] bg-[#0d1117] text-[#8b949e] hover:text-[#e6edf3] hover:border-[#484f58] transition-all cursor-pointer"
                      >
                        {copiedIndex === i ? (
                          <>
                            <svg
                              className="w-3.5 h-3.5 text-green-400"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                            Copied!
                          </>
                        ) : (
                          <>
                            <svg
                              className="w-3.5 h-3.5"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                              />
                            </svg>
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Subject line for InMail */}
                  {msg.subject && (
                    <div className="px-5 py-2 border-b border-[#30363d]/50 bg-[#0d1117]/50">
                      <span className="text-xs text-[#8b949e]">Subject: </span>
                      <span className="text-sm text-[#e6edf3] font-medium">
                        {msg.subject}
                      </span>
                    </div>
                  )}

                  {/* Message Body */}
                  <div className="px-5 py-4">
                    <p className="text-sm text-[#c9d1d9] leading-relaxed whitespace-pre-wrap">
                      {msg.body}
                    </p>
                  </div>

                  {/* Tip */}
                  {msg.tip && (
                    <div className="px-5 py-3 border-t border-[#30363d]/50 bg-[#0A66C2]/5">
                      <p className="text-xs text-[#8b949e]">
                        <span className="text-[#70b5f9] font-medium">
                          Tip:{" "}
                        </span>
                        {msg.tip}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Loading Skeleton */}
        {loading && (
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="border border-[#30363d] bg-[#161b22] rounded-xl p-5"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-20 h-5 rounded animate-shimmer" />
                  <div className="w-16 h-5 rounded animate-shimmer" />
                </div>
                <div className="space-y-2">
                  <div className="w-full h-4 rounded animate-shimmer" />
                  <div className="w-4/5 h-4 rounded animate-shimmer" />
                  <div className="w-3/5 h-4 rounded animate-shimmer" />
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#30363d] mt-20">
        <div className="max-w-5xl mx-auto px-6 py-6 text-center text-xs text-[#8b949e]">
          Built with Groq + Llama 3.3 &middot; Messages are AI-generated —
          always review before sending
        </div>
      </footer>
    </div>
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────

function StepHeader({ number, title }: { number: number; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-7 h-7 rounded-full bg-[#0A66C2] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
        {number}
      </span>
      <h3 className="text-lg font-semibold text-[#e6edf3]">{title}</h3>
    </div>
  );
}

function InputField({
  label,
  placeholder,
  value,
  onChange,
  required,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-[#c9d1d9] mb-1.5">
        {label}
        {required && <span className="text-[#0A66C2] ml-1">*</span>}
      </label>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-2.5 rounded-lg border border-[#30363d] bg-[#0d1117] text-[#e6edf3] text-sm placeholder:text-[#484f58] focus:outline-none focus:border-[#0A66C2] focus:ring-1 focus:ring-[#0A66C2]/50 transition-colors"
      />
    </div>
  );
}

function TextareaField({
  label,
  placeholder,
  value,
  onChange,
  required,
  rows = 3,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  rows?: number;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-[#c9d1d9] mb-1.5">
        {label}
        {required && <span className="text-[#0A66C2] ml-1">*</span>}
      </label>
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="w-full px-4 py-2.5 rounded-lg border border-[#30363d] bg-[#0d1117] text-[#e6edf3] text-sm placeholder:text-[#484f58] focus:outline-none focus:border-[#0A66C2] focus:ring-1 focus:ring-[#0A66C2]/50 transition-colors resize-none"
      />
    </div>
  );
}
