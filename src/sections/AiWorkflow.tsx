"use client";

import { useState, type ComponentType } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Compass,
  Code2,
  ShieldCheck,
  Rocket,
  Check,
  Sparkles,
  User,
  Bot,
  FileText,
  FileCode2,
  Terminal,
  Activity,
  Zap,
  GitBranch,
  Layers,
  Gauge,
} from "lucide-react";
import {
  SiClaude,
  SiGithubcopilot,
  SiVercel,
  SiGooglechrome,
  SiGooglegemini,
} from "react-icons/si";
import { SectionHeader } from "./SectionHeader";
import { Card } from "@/components/Card";

type IconComponent = ComponentType<{ className?: string; style?: React.CSSProperties }>;

interface ToolMeta {
  name: string;
  icon: IconComponent;
  color: string;
}

const TOOL_MAP: Record<string, ToolMeta> = {
  "Antigravity IDE": { name: "Antigravity IDE", icon: SiGooglegemini, color: "#8E75FF" },
  Claude: { name: "Claude", icon: SiClaude, color: "#D97757" },
  "GitHub Copilot": { name: "GitHub Copilot", icon: SiGithubcopilot, color: "#38BDF8" },
  "GPT-4o": { name: "GPT-4o", icon: Bot, color: "#34D399" },
  Vercel: { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
  "Chrome DevTools": { name: "Chrome DevTools", icon: SiGooglechrome, color: "#4285F4" },
};

interface StagePoint {
  text: string;
  icon: IconComponent;
}

interface WorkflowStage {
  id: string;
  step: string;
  label: string;
  icon: IconComponent;
  headline: string;
  summary: string;
  humanOwns: StagePoint[];
  aiAssists: StagePoint[];
  tools: string[];
  previewTitle: string;
  previewIcon: IconComponent;
  previewLines: { prefix: string; text: string; tone?: "emerald" | "sky" | "muted" | "amber" }[];
}

const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: "plan",
    step: "01",
    label: "Plan",
    icon: Compass,
    headline: "Scope cleanly before writing code",
    summary:
      "I break features into components, edge cases, and data contracts first — using AI as a sounding board to stress-test assumptions.",
    humanOwns: [
      { text: "System architecture & state flow", icon: Layers },
      { text: "UX trade-offs & responsive behavior", icon: Compass },
      { text: "API contracts & acceptance criteria", icon: FileText },
    ],
    aiAssists: [
      { text: "Drafting edge-case checklists", icon: Sparkles },
      { text: "Comparing library or pattern options", icon: GitBranch },
      { text: "Spotting missing accessibility states", icon: ShieldCheck },
    ],
    tools: ["Claude", "GPT-4o"],
    previewTitle: "spec-checklist.md",
    previewIcon: FileText,
    previewLines: [
      { prefix: "✓", text: "Component boundary & props typed", tone: "emerald" },
      { prefix: "✓", text: "Loading, empty & error states mapped", tone: "emerald" },
      { prefix: "→", text: "Checking keyboard & Escape focus trap", tone: "sky" },
      { prefix: "·", text: "Ready to scaffold implementation", tone: "muted" },
    ],
  },
  {
    id: "build",
    step: "02",
    label: "Build",
    icon: Code2,
    headline: "Skip boilerplate, focus on craft",
    summary:
      "AI speeds up repetitive UI scaffolding and refactors, leaving more time for micro-interactions, performance, and clean component APIs.",
    humanOwns: [
      { text: "Component composition & styling polish", icon: Layers },
      { text: "Animation feel & interaction timing", icon: Zap },
      { text: "Readability and maintainability", icon: Code2 },
    ],
    aiAssists: [
      { text: "Generating typed scaffolding & mocks", icon: FileCode2 },
      { text: "Refactoring repetitive logic", icon: GitBranch },
      { text: "Writing regex, transforms & CSS math", icon: Sparkles },
    ],
    tools: ["Antigravity IDE", "GitHub Copilot"],
    previewTitle: "Card.tsx",
    previewIcon: FileCode2,
    previewLines: [
      { prefix: "+", text: "export const FeatureCard = ({ title, icon }) => {", tone: "emerald" },
      { prefix: "+", text: "  // reusable accessible card primitive", tone: "muted" },
      { prefix: " ", text: "  return <Card className='p-6'>...</Card>;", tone: "sky" },
      { prefix: "+", text: "};", tone: "emerald" },
    ],
  },
  {
    id: "review",
    step: "03",
    label: "Review",
    icon: ShieldCheck,
    headline: "Audit early, ship with confidence",
    summary:
      "Every diff goes through a human review plus AI-assisted sanity checks for TypeScript strictness, bundle weight, and runtime edge cases.",
    humanOwns: [
      { text: "Final code review & logic verification", icon: Check },
      { text: "Real browser testing across viewports", icon: Gauge },
      { text: "Deciding what actually ships", icon: ShieldCheck },
    ],
    aiAssists: [
      { text: "Flagging unused imports & dead code", icon: Zap },
      { text: "Catching null/race-condition edge cases", icon: Sparkles },
      { text: "Suggesting leaner bundle alternatives", icon: Activity },
    ],
    tools: ["Antigravity IDE", "Claude"],
    previewTitle: "qa-audit.log",
    previewIcon: Terminal,
    previewLines: [
      { prefix: "PASS", text: "tsc --noEmit (0 errors)", tone: "emerald" },
      { prefix: "PASS", text: "eslint --next (0 warnings)", tone: "emerald" },
      { prefix: "INFO", text: "Unused icon library removed (-25 kB)", tone: "sky" },
      { prefix: "OK", text: "Verified mobile & desktop breakpoints", tone: "amber" },
    ],
  },
  {
    id: "ship",
    step: "04",
    label: "Ship",
    icon: Rocket,
    headline: "Deploy, measure, iterate",
    summary:
      "Once live, I monitor Core Web Vitals, SEO signals, and real user friction — tuning LCP, asset sizes, and interactions continuously.",
    humanOwns: [
      { text: "Release verification on production", icon: Rocket },
      { text: "Monitoring Core Web Vitals & UX", icon: Gauge },
      { text: "Prioritizing follow-up polish", icon: Layers },
    ],
    aiAssists: [
      { text: "Automating SEO metadata & schema", icon: Sparkles },
      { text: "Compressing static asset pipelines", icon: Zap },
      { text: "Drafting clear commit & PR notes", icon: GitBranch },
    ],
    tools: ["Vercel", "Chrome DevTools"],
    previewTitle: "deploy.status",
    previewIcon: Activity,
    previewLines: [
      { prefix: "●", text: "Build succeeded · static prerender", tone: "emerald" },
      { prefix: "●", text: "robots.txt & sitemap.xml active", tone: "sky" },
      { prefix: "●", text: "OpenGraph preview generated", tone: "sky" },
      { prefix: "✓", text: "Live on navaneethan.vercel.app", tone: "emerald" },
    ],
  },
];

const DAILY_TOOLS = [
  "Antigravity IDE",
  "Claude",
  "GitHub Copilot",
  "GPT-4o",
  "Vercel",
  "Chrome DevTools",
];

const TONE_CLASSES: Record<string, string> = {
  emerald: "text-emerald-300",
  sky: "text-sky-300",
  amber: "text-amber-300",
  muted: "text-white/45",
};

export const AiWorkflowSection = () => {
  const [activeId, setActiveId] = useState(WORKFLOW_STAGES[0].id);
  const activeStage =
    WORKFLOW_STAGES.find((stage) => stage.id === activeId) ?? WORKFLOW_STAGES[0];
  const ActiveIcon = activeStage.icon;
  const PreviewIcon = activeStage.previewIcon;

  return (
    <section id="ai-workflow" className="py-20 md:py-24 relative overflow-hidden">
      <div className="container">
        <SectionHeader
          eyebrow="How I Work"
          title="From Idea to Production"
          description="A practical, human-led workflow where AI handles boilerplate and first passes — and I own every architectural decision."
        />

        {/* Interactive Stage Stepper */}
        <div className="mt-10 md:mt-12 flex justify-center">
          <div
            role="tablist"
            aria-label="Development workflow stages"
            className="w-full md:w-auto grid grid-cols-2 md:inline-flex md:flex-nowrap items-center justify-center gap-1.5 p-1.5 rounded-2xl md:rounded-full bg-gray-900/80 border border-white/10 backdrop-blur-xl shadow-xl"
          >
            {WORKFLOW_STAGES.map((stage) => {
              const Icon = stage.icon;
              const isActive = stage.id === activeId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(stage.id)}
                  className={`relative justify-center px-4 py-2.5 md:py-2 rounded-xl md:rounded-full text-xs md:text-sm font-semibold transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap ${
                    isActive ? "text-gray-950" : "text-white/65 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="workflow-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl md:rounded-full bg-gradient-to-r from-emerald-300 to-sky-400"
                    />
                  )}
                  <Icon className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">{stage.label}</span>
                  <span
                    className={`relative z-10 font-mono text-[10px] ${
                      isActive ? "text-gray-950/70" : "text-white/35"
                    }`}
                  >
                    {stage.step}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Showcase Card */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <Card className="p-5 md:p-8 lg:p-10 bg-gray-900/60 border border-white/15 backdrop-blur-xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left: Description + Ownership Split */}
                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-400/20 to-sky-400/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shadow-lg shadow-emerald-500/10 shrink-0">
                          <ActiveIcon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400">
                          Stage {activeStage.step} · {activeStage.label}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl text-white tracking-tight leading-snug">
                        {activeStage.headline}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-white/65 leading-relaxed max-w-xl">
                        {activeStage.summary}
                      </p>
                    </div>

                    {/* Human vs AI Ownership Columns */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10">
                        <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-white mb-3">
                          <span className="w-5 h-5 rounded-md bg-white/10 flex items-center justify-center">
                            <User className="w-3 h-3 text-emerald-400" />
                          </span>
                          <span>I Own</span>
                        </div>
                        <ul className="space-y-2.5">
                          {activeStage.humanOwns.map((item) => {
                            const PointIcon = item.icon;
                            return (
                              <li
                                key={item.text}
                                className="flex items-start gap-2.5 text-xs text-white/75 leading-relaxed"
                              >
                                <PointIcon className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                                <span>{item.text}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      <div className="p-4 rounded-2xl bg-emerald-500/[0.04] border border-emerald-400/15">
                        <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-300 mb-3">
                          <span className="w-5 h-5 rounded-md bg-emerald-400/15 flex items-center justify-center">
                            <Sparkles className="w-3 h-3 text-emerald-300" />
                          </span>
                          <span>AI Assists</span>
                        </div>
                        <ul className="space-y-2.5">
                          {activeStage.aiAssists.map((item) => {
                            const PointIcon = item.icon;
                            return (
                              <li
                                key={item.text}
                                className="flex items-start gap-2.5 text-xs text-white/75 leading-relaxed"
                              >
                                <PointIcon className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                                <span>{item.text}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Right: Terminal/Code Preview + Branded Tool Badges */}
                  <div className="lg:col-span-5 flex flex-col justify-between h-full">
                    <div className="rounded-2xl bg-gray-950/90 border border-white/10 overflow-hidden shadow-2xl">
                      <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.03] border-b border-white/10">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-white/55">
                          <PreviewIcon className="w-3.5 h-3.5 text-emerald-400" />
                          {activeStage.previewTitle}
                        </span>
                      </div>
                      <div className="p-5 font-mono text-xs space-y-3">
                        {activeStage.previewLines.map((line, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <span
                              className={`shrink-0 font-bold ${
                                TONE_CLASSES[line.tone ?? "muted"]
                              }`}
                            >
                              {line.prefix}
                            </span>
                            <span className="text-white/80 leading-relaxed">
                              {line.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Stage Tools with Real Brand Icons */}
                    <div className="mt-4 flex items-center flex-wrap gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-white/35 mr-1">
                        Used here:
                      </span>
                      {activeStage.tools.map((toolName) => {
                        const meta = TOOL_MAP[toolName];
                        const ToolIcon = meta.icon;
                        return (
                          <span
                            key={toolName}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-white/[0.06] border border-white/10 text-white/85"
                          >
                            <ToolIcon className="w-3.5 h-3.5 shrink-0" style={{ color: meta.color }} />
                            {toolName}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Branded Daily Tools Pill Row */}
        <div className="mt-8 flex items-center justify-center flex-wrap gap-2.5">
          {DAILY_TOOLS.map((toolName) => {
            const meta = TOOL_MAP[toolName];
            const ToolIcon = meta.icon;
            return (
              <div
                key={toolName}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-white/20 text-xs font-medium text-white/65 hover:text-white transition-all cursor-default"
              >
                <ToolIcon className="w-3.5 h-3.5 shrink-0" style={{ color: meta.color }} />
                <span>{toolName}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
