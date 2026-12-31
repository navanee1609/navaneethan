"use client";

import { useState } from "react";
import { FaCheck } from "react-icons/fa";
import { Briefcase, Wrench, Handshake, Hand, Sparkles, RotateCcw } from "lucide-react";
import grainImage from "@/assets/images/grain.jpg";

export interface QuickIntent {
  id: string;
  label: string;
  hint: string;
  subject: string;
  template: string;
  accent: string;
  icon: typeof Briefcase;
}

const DEFAULT_INTENTS: QuickIntent[] = [
  {
    id: "role",
    label: "Full-Time Role",
    hint: "Hiring for a dev role",
    icon: Briefcase,
    accent: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    subject: "Front-End Developer Opportunity",
    template:
      "Hi Navaneethan, we have a Front-End Developer role that could be a great fit for your Angular/React experience. Would love to share more details!",
  },
  {
    id: "freelance",
    label: "Freelance Project",
    hint: "Web app or UI build",
    icon: Wrench,
    accent: "text-sky-400 bg-sky-400/10 border-sky-400/20",
    subject: "Freelance Web Project Inquiry",
    template:
      "Hi Navaneethan, I have a web project in mind and would love to discuss scope, timeline, and availability.",
  },
  {
    id: "collab",
    label: "Collaboration",
    hint: "Product or open source",
    icon: Handshake,
    accent: "text-purple-400 bg-purple-400/10 border-purple-400/20",
    subject: "Collaboration Idea",
    template:
      "Hi Navaneethan, I'd love to collaborate with you on an upcoming product or open-source idea!",
  },
  {
    id: "hello",
    label: "Quick Hello",
    hint: "Just want to connect",
    icon: Hand,
    accent: "text-amber-400 bg-amber-400/10 border-amber-400/20",
    subject: "Quick Hello",
    template:
      "Hi Navaneethan, just came across your portfolio and wanted to connect!",
  },
];

export interface QuickStartMessageProps {
  /** CSS selector scoping the target form inputs (defaults to `#contact`). */
  formSelector?: string;
  intents?: QuickIntent[];
}

export const QuickStartMessage = ({
  formSelector = "#contact",
  intents = DEFAULT_INTENTS,
}: QuickStartMessageProps) => {
  const [selectedIntent, setSelectedIntent] = useState<string | null>(null);
  const [justFilled, setJustFilled] = useState(false);

  const handleSelectIntent = (intent: QuickIntent) => {
    setSelectedIntent(intent.id);
    const subjectInput = document.querySelector<HTMLInputElement>(
      `${formSelector} input[name="subject"]`
    );
    const textarea = document.querySelector<HTMLTextAreaElement>(
      `${formSelector} textarea[name="message"]`
    );
    if (subjectInput) subjectInput.value = intent.subject;
    if (textarea) {
      textarea.value = intent.template;
      textarea.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => textarea.focus(), 250);
    }
    setJustFilled(true);
    setTimeout(() => setJustFilled(false), 2000);
  };

  const handleClearIntent = () => {
    setSelectedIntent(null);
    setJustFilled(false);
    const subjectInput = document.querySelector<HTMLInputElement>(
      `${formSelector} input[name="subject"]`
    );
    const textarea = document.querySelector<HTMLTextAreaElement>(
      `${formSelector} textarea[name="message"]`
    );
    if (subjectInput) subjectInput.value = "";
    if (textarea) textarea.value = "";
  };

  return (
    <div className="bg-gray-800/70 border border-white/10 rounded-3xl p-6 relative overflow-hidden backdrop-blur-md shadow-xl pointer-events-auto">
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: `url(${grainImage.src})` }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase tracking-wider text-emerald-400">
              <Sparkles className="w-3 h-3" />
              <span>Quick Start</span>
            </p>
            <p className="text-sm font-semibold text-white mt-1">
              Tap a topic to auto-fill Subject &amp; Message above
            </p>
          </div>

          {justFilled ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 text-[10.5px] font-mono font-semibold shrink-0">
              <FaCheck className="text-[9px]" />
              Filled
            </span>
          ) : (
            selectedIntent && (
              <button
                type="button"
                onClick={handleClearIntent}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-white/60 hover:text-white text-[10.5px] font-mono transition shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-2.5 h-2.5" />
                Clear
              </button>
            )
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {intents.map((intent) => {
            const Icon = intent.icon;
            const isActive = selectedIntent === intent.id;
            return (
              <button
                key={intent.id}
                type="button"
                onClick={() => handleSelectIntent(intent)}
                className={`group flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  isActive
                    ? "bg-emerald-400/10 border-emerald-400/50 shadow-lg shadow-emerald-500/10"
                    : "bg-white/[0.04] hover:bg-white/[0.08] border-white/10 hover:border-white/20"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${intent.accent}`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-white truncate">
                    {intent.label}
                  </p>
                  <p className="text-[11px] text-white/50 truncate">
                    {intent.hint}
                  </p>
                </div>
                {isActive && (
                  <FaCheck className="text-emerald-400 text-xs shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
