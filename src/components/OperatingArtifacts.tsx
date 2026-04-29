import type { Key, ReactNode } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Database,
  FileText,
  GitBranch,
  MailCheck,
  MessageSquareText,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

type ArtifactTone = 'blue' | 'emerald' | 'amber' | 'violet' | 'rose' | 'neutral';

const toneMap: Record<ArtifactTone, { accent: string; soft: string; text: string; border: string }> = {
  blue: {
    accent: '#38bdf8',
    soft: 'rgba(56, 189, 248, 0.1)',
    text: 'text-sky-200/80',
    border: 'border-white/12',
  },
  emerald: {
    accent: '#34d399',
    soft: 'rgba(52, 211, 153, 0.09)',
    text: 'text-emerald-100/75',
    border: 'border-white/12',
  },
  amber: {
    accent: '#fbbf24',
    soft: 'rgba(251, 191, 36, 0.09)',
    text: 'text-amber-100/75',
    border: 'border-white/12',
  },
  violet: {
    accent: '#a78bfa',
    soft: 'rgba(167, 139, 250, 0.09)',
    text: 'text-violet-100/75',
    border: 'border-white/12',
  },
  rose: {
    accent: '#fb7185',
    soft: 'rgba(251, 113, 133, 0.08)',
    text: 'text-rose-100/72',
    border: 'border-white/12',
  },
  neutral: {
    accent: '#d4d4d8',
    soft: 'rgba(255, 255, 255, 0.055)',
    text: 'text-white/68',
    border: 'border-white/12',
  },
};

type DataArtifactCardProps = {
  key?: Key;
  eyebrow?: string;
  title: string;
  description: string;
  status?: string;
  source?: string;
  metric?: string;
  tone?: ArtifactTone;
  confidence?: string;
  owner?: string;
  action?: string;
  icon?: ReactNode;
  className?: string;
};

export function DataArtifactCard({
  eyebrow,
  title,
  description,
  status,
  source,
  metric,
  tone = 'blue',
  confidence,
  owner,
  action,
  icon,
  className = '',
}: DataArtifactCardProps) {
  const toneValues = toneMap[tone];

  return (
    <article
      data-gsap-card
      className={`artifact-card group relative overflow-hidden rounded-[1.15rem] border border-white/12 bg-white/[0.035] p-5 text-left shadow-[0_16px_48px_rgba(0,0,0,0.32)] backdrop-blur-md transition-colors duration-300 hover:bg-white/[0.055] ${className}`}
      style={{
        backgroundColor: 'rgba(6, 10, 13, 0.82)',
        backgroundImage: `radial-gradient(circle at 94% 10%, ${toneValues.soft}, transparent 34%), linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.014))`,
      }}
    >
      <div className="absolute inset-y-0 left-0 w-px opacity-70" style={{ backgroundColor: toneValues.accent }} />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:36px_36px] opacity-18" />
      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            {eyebrow && <div className="eyebrow text-white/38">{eyebrow}</div>}
            <h3 className="mt-2 text-[1.05rem] font-semibold leading-tight tracking-normal text-white sm:text-[1.16rem]">
              {title}
            </h3>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[0.85rem] border border-white/12 bg-black/35 text-white/58 transition-colors duration-300 group-hover:text-white/82">
            {icon ?? <FileText className="h-4 w-4" />}
          </div>
        </div>

        <p className="text-sm leading-relaxed text-white/62">{description}</p>

        <div className="mt-5 grid grid-cols-2 gap-2 text-[11px] text-white/52">
          {source && <MetaBox label="Source" value={source} />}
          {metric && <MetaBox label="Metric" value={metric} />}
          {confidence && <MetaBox label="Confidence" value={confidence} />}
          {owner && <MetaBox label="Owner" value={owner} />}
        </div>

        {(status || action) && (
          <div className="mt-auto pt-5">
            <div className="grid gap-2 border-t border-white/10 pt-4 sm:grid-cols-[1fr_auto] sm:items-center">
              {status && (
                <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.13em] text-white/48">
                  <CheckCircle2 className="h-3.5 w-3.5 text-white/38" />
                  {status}
                </span>
              )}
              {action && <span className="text-[12px] leading-snug text-white/60 sm:text-right">{action}</span>}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

function MetaBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[0.75rem] border border-white/10 bg-black/25 px-3 py-2">
      <div className="text-[8px] font-bold uppercase tracking-[0.14em] text-white/30">{label}</div>
      <div className="mt-1 truncate text-[12px] font-medium text-white/70">{value}</div>
    </div>
  );
}

const sources = ['Shopify', 'Meta Ads', 'Google Ads', 'Klaviyo', 'GA4', 'Sheets', 'Gmail', 'Slack'];
const intelligence = ['Clean data', 'Deduplicate', 'Detect anomalies', 'Label tasks', 'Draft next steps'];
const outputs = ['Weekly report', 'Action queue', 'Campaign recap', 'Lead response', 'Exec summary'];

export function SourceStrip({ className = '' }: { className?: string }) {
  return (
    <div className={`grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8 ${className}`} aria-label="Connected source systems">
      {sources.map((source) => (
        <div key={source} className="flex min-h-11 items-center gap-2 rounded-[0.8rem] border border-white/10 bg-white/[0.035] px-3 py-2 text-[11px] font-semibold text-white/62">
          <span className="h-3 w-px bg-white/18" aria-hidden="true" />
          {source}
        </div>
      ))}
    </div>
  );
}

export function WorkflowMapGraphic({ className = '' }: { className?: string }) {
  return (
    <div
      data-gsap-graphic
      role="img"
      aria-label="Workflow map showing inputs, intelligence layer, and reviewed outputs"
      className={`relative overflow-hidden rounded-[1.35rem] border border-white/12 bg-black/48 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.42)] backdrop-blur-xl sm:p-6 xl:p-7 ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(56,189,248,0.12),transparent_38%),linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:auto,44px_44px,44px_44px] opacity-65" />

      <div className="relative z-10 hidden items-stretch gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_2rem_minmax(0,1.08fr)_2rem_minmax(0,1fr)] xl:gap-5 xl:grid-cols-[minmax(10rem,1fr)_2.25rem_minmax(11rem,1.08fr)_2.25rem_minmax(10rem,1fr)]">
        <WorkflowColumn eyebrow="Inputs" title="Messy business data" items={sources.slice(0, 6)} tone="blue" />
        <ConnectorArrow />
        <WorkflowColumn eyebrow="Intelligence" title="AI operating layer" items={intelligence} tone="violet" featured />
        <ConnectorArrow />
        <WorkflowColumn eyebrow="Outputs" title="Reviewed deliverables" items={outputs} tone="emerald" />
      </div>

      <div className="relative z-10 grid gap-3 lg:hidden">
        {[
          ['01', 'Inputs', 'Shopify, ads, email, analytics, sheets, and inboxes feed the workflow.'],
          ['02', 'Intelligence', 'Data is cleaned, compared, summarized, and turned into recommendations.'],
          ['03', 'Human review', 'Sensitive actions stay editable and approval-gated before anything ships.'],
          ['04', 'Outputs', 'Reports, recaps, lead drafts, action queues, and summaries land where your team works.'],
        ].map(([step, title, copy]) => (
          <div key={step} className="relative rounded-[0.95rem] border border-white/10 bg-black/42 p-4">
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-[0.65rem] border border-white/12 bg-white/[0.04] text-[10px] font-bold text-white/56">
                {step}
              </span>
              <h3 className="text-[1.02rem] font-semibold text-white">{title}</h3>
            </div>
            <p className="text-sm leading-relaxed text-white/62">{copy}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function WorkflowColumn({
  eyebrow,
  title,
  items,
  tone,
  featured = false,
}: {
  eyebrow: string;
  title: string;
  items: string[];
  tone: ArtifactTone;
  featured?: boolean;
}) {
  const toneValues = toneMap[tone];

  return (
    <div
      className={`rounded-[1rem] border border-white/12 bg-white/[0.035] p-5 xl:p-6 ${featured ? 'shadow-[0_0_34px_rgba(56,189,248,0.1)]' : ''}`}
      style={{ backgroundImage: `radial-gradient(circle at 86% 8%, ${toneValues.soft}, transparent 36%)` }}
    >
      <div className="eyebrow text-white/36">{eyebrow}</div>
      <h3 className="mt-2 text-[1.12rem] font-semibold leading-snug tracking-normal text-white xl:text-[1.26rem]">{title}</h3>
      <div className="mt-5 grid gap-2">
        {items.map((item) => (
          <div key={item} className="flex min-h-11 items-center gap-2 rounded-[0.72rem] border border-white/10 bg-black/28 px-3.5 py-2.5 text-[0.9rem] leading-snug text-white/70">
            <span className="h-3 w-px" style={{ backgroundColor: toneValues.accent }} aria-hidden="true" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function ConnectorArrow() {
  return (
    <div className="flex min-w-8 items-center justify-center" aria-hidden="true">
      <div className="relative h-px w-8 bg-white/12 xl:w-9">
        <span className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-r border-t border-white/24" />
      </div>
    </div>
  );
}

const insightRows = [
  { issue: 'Meta spend rose while return stayed flat', source: 'Meta Ads', status: 'Review', tone: 'amber' as const },
  { issue: 'Abandoned-cart flow recovered revenue mid-week', source: 'Klaviyo', status: 'Approved', tone: 'emerald' as const },
  { issue: 'Branded search conversion dipped week over week', source: 'Google Ads', status: 'Watch', tone: 'blue' as const },
  { issue: 'Product traffic up, add-to-cart rate down', source: 'Shopify', status: 'Assign', tone: 'violet' as const },
];

export function WeeklySignalPreview({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  return (
    <div
      data-gsap-graphic
      role="img"
      aria-label="Weekly Signal dashboard preview with revenue snapshot, action queue, and review status"
      tabIndex={0}
      className={`group relative overflow-hidden rounded-[1.35rem] border border-white/12 bg-black/56 p-4 shadow-[0_24px_82px_rgba(0,0,0,0.48)] backdrop-blur-xl transition-colors duration-300 hover:bg-black/62 focus:outline-none focus:ring-2 focus:ring-white/18 sm:p-6 ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_0%,rgba(56,189,248,0.12),transparent_34%),radial-gradient(circle_at_84%_10%,rgba(255,255,255,0.055),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.015))]" />
      <div className="relative z-10 mb-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
        <div>
          <div className="eyebrow text-white/42">Weekly Signal</div>
          <h3 className="mt-2 text-2xl font-semibold tracking-normal text-white sm:text-3xl">Reviewed report workspace.</h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60 sm:text-[15px]">
            A compact operating artifact for weekly movement, flagged anomalies, and owner-ready recommendations.
          </p>
        </div>
        <div className="grid rounded-[0.85rem] border border-white/10 bg-black/28 px-3 py-2 text-left">
          <span className="text-[9px] font-bold uppercase tracking-[0.13em] text-white/34">Review state</span>
          <span className="mt-1 flex items-center gap-2 text-xs font-semibold text-white/72">
            <ClipboardCheck className="h-3.5 w-3.5 text-white/45" />
            Ready
          </span>
        </div>
      </div>

      <div className={`relative z-10 grid gap-4 ${compact ? 'lg:grid-cols-1' : 'lg:grid-cols-[0.9fr_1.1fr]'}`}>
        <div className="flex h-full flex-col rounded-[1rem] border border-white/10 bg-black/34 p-4 transition-transform duration-500 group-hover:-translate-y-0.5">
          <div className="mb-4 grid grid-cols-2 gap-3">
            <MetricTile label="Revenue movement" value="+$42.8k" />
            <MetricTile label="Manual time removed" value="7.5h" />
          </div>
          <div className="relative min-h-[210px] flex-1 overflow-hidden rounded-[0.9rem] border border-white/10 bg-black/34 p-4">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:34px_34px] opacity-35" />
            <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex items-center justify-between border-t border-white/10 pt-3 text-[10px] font-bold uppercase tracking-[0.13em] text-white/32">
              <span>Revenue</span>
              <span>Benchmark</span>
            </div>
            <svg className="relative z-10 h-full min-h-[174px] w-full overflow-visible pb-7" viewBox="0 0 336 176" preserveAspectRatio="none">
              {[34, 78, 122].map((y) => (
                <path key={y} d={`M0 ${y} H336`} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              ))}
              <path d="M8 118 C44 110 58 84 92 88 C126 92 134 42 168 48 C206 54 204 112 238 96 C268 84 286 54 326 42" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="10" strokeLinecap="round" />
              <path data-gsap-line d="M8 118 C44 110 58 84 92 88 C126 92 134 42 168 48 C206 54 204 112 238 96 C268 84 286 54 326 42" fill="none" stroke="rgba(226,232,240,0.9)" strokeWidth="3.5" strokeLinecap="round" />
              <path data-gsap-line data-gsap-duration="1.4" d="M8 140 C48 130 68 118 102 120 C136 122 150 96 184 100 C224 104 236 92 268 72 C294 58 316 62 326 56" fill="none" stroke="rgba(148,163,184,0.6)" strokeWidth="2.4" strokeLinecap="round" />
              <rect x="164" y="44" width="8" height="8" rx="2" fill="rgba(226,232,240,0.88)" />
              <rect x="234" y="92" width="8" height="8" rx="2" fill="rgba(148,163,184,0.78)" />
            </svg>
          </div>
        </div>

        <div className="grid gap-3">
          {insightRows.slice(0, compact ? 3 : 4).map((row) => (
            <InsightRow key={row.issue} {...row} />
          ))}
        </div>
      </div>
    </div>
  );
}

function MetricTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[0.82rem] border border-white/10 bg-white/[0.035] p-3">
      <div className="text-[9px] font-bold uppercase tracking-[0.13em] text-white/34">{label}</div>
      <div className="mt-1 text-xl font-semibold text-white">{value}</div>
    </div>
  );
}

function InsightRow({ issue, source, status, tone }: { key?: Key; issue: string; source: string; status: string; tone: ArtifactTone }) {
  const toneValues = toneMap[tone];

  return (
    <div className="rounded-[0.9rem] border border-white/10 bg-white/[0.035] p-4 transition-transform duration-300 hover:-translate-y-0.5">
      <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[0.13em] text-white/34">{source}</div>
          <div className="mt-1 text-sm font-medium leading-snug text-white/82">{issue}</div>
        </div>
        <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.13em] text-white/46">
          <span className="h-3 w-px" style={{ backgroundColor: toneValues.accent }} aria-hidden="true" />
          {status}
        </span>
      </div>
    </div>
  );
}

const approvalSteps = [
  { title: 'Draft', copy: 'AI prepares the report, recap, or reply from source-linked context.', icon: <FileText className="h-4 w-4" />, tone: 'blue' as const },
  { title: 'Review', copy: 'An owner reads the reasoning, edits copy, and checks assumptions.', icon: <ClipboardCheck className="h-4 w-4" />, tone: 'violet' as const },
  { title: 'Approve', copy: 'Sensitive actions require explicit approval before anything moves.', icon: <ShieldCheck className="h-4 w-4" />, tone: 'emerald' as const },
  { title: 'Send', copy: 'Outputs ship to Gmail, Slack, Docs, Sheets, or your CRM.', icon: <MailCheck className="h-4 w-4" />, tone: 'amber' as const },
  { title: 'Log', copy: 'The decision, owner, and source trail stay visible for follow-up.', icon: <Database className="h-4 w-4" />, tone: 'neutral' as const },
];

export function ApprovalPipelineGraphic({ className = '' }: { className?: string }) {
  return (
    <div
      data-gsap-graphic
      role="img"
      aria-label="Approval pipeline showing draft, review, approve, send, and log stages"
      className={`relative overflow-hidden rounded-[1.35rem] border border-white/12 bg-black/50 p-4 shadow-[0_24px_78px_rgba(0,0,0,0.42)] backdrop-blur-xl sm:p-6 ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(129,140,248,0.13),transparent_36%),linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.014))]" />
      <div className="relative z-10 mb-6">
        <div className="eyebrow text-white/42">Approval layer</div>
        <h3 className="mt-2 text-2xl font-semibold tracking-normal text-white sm:text-3xl">AI drafts. Humans decide.</h3>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-[15px]">
          Keep automation fast while important outputs stay editable, reviewed, and logged.
        </p>
      </div>

      <div className="relative z-10 grid gap-3 lg:grid-cols-5">
        <div className="absolute left-8 right-8 top-8 hidden h-px bg-white/10 lg:block" />
        {approvalSteps.map((step, index) => {
          const toneValues = toneMap[step.tone];
          return (
            <div key={step.title} data-gsap-card className="relative rounded-[0.95rem] border border-white/10 bg-black/38 p-4">
              <div className="mb-4 flex items-center gap-3">
                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-[0.78rem] border border-white/12 bg-black text-white/58">
                  {step.icon}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-[0.13em] text-white/32">0{index + 1}</span>
              </div>
              <h4 className="text-base font-semibold text-white">{step.title}</h4>
              <p className="mt-2 text-[13px] leading-relaxed text-white/58">{step.copy}</p>
              <span className="mt-4 block h-px w-12" style={{ backgroundColor: toneValues.accent }} aria-hidden="true" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function BeforeAfterArtifact({ className = '' }: { className?: string }) {
  const before = ['Manual exports', 'Spreadsheet cleanup', 'Screenshot status updates', 'Late anomaly discovery', 'No clear owner'];
  const after = ['Normalized inputs', 'Report draft', 'Anomaly queue', 'Review checklist', 'Logged action plan'];

  return (
    <div className={`grid gap-5 lg:grid-cols-[1fr_auto_1fr] ${className}`}>
      <ArtifactList title="Before automation" items={before} tone="neutral" />
      <div className="hidden items-center justify-center lg:flex">
        <div className="flex h-12 w-12 items-center justify-center rounded-[0.9rem] border border-white/12 bg-white/[0.04] text-white/62">
          <ArrowRight className="h-5 w-5" />
        </div>
      </div>
      <ArtifactList title="After automation" items={after} tone="blue" highlighted />
    </div>
  );
}

function ArtifactList({
  title,
  items,
  tone,
  highlighted = false,
}: {
  title: string;
  items: string[];
  tone: ArtifactTone;
  highlighted?: boolean;
}) {
  const toneValues = toneMap[tone];

  return (
    <div className={`relative overflow-hidden rounded-[1.15rem] border border-white/12 bg-white/[0.035] p-5 sm:p-7 ${highlighted ? 'shadow-[0_0_34px_rgba(56,189,248,0.08)]' : ''}`}>
      <div className="eyebrow text-white/36">{title}</div>
      <div className="mt-5 grid gap-3">
        {items.map((item) => (
          <div key={item} className="flex items-center gap-3 rounded-[0.9rem] border border-white/10 bg-black/28 px-4 py-3 text-sm text-white/70">
            <CheckCircle2 className={`h-4 w-4 shrink-0 ${highlighted ? toneValues.text : 'text-white/25'}`} />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AuditOutputPreview({ className = '' }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Audit output preview showing manual work score, data readiness, first workflow, and quick wins"
      className={`relative overflow-hidden rounded-[1.35rem] border border-white/12 bg-black/54 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.42)] backdrop-blur-xl sm:p-6 ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(255,255,255,0.08),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.052),rgba(255,255,255,0.014))]" />
      <div className="relative z-10">
        <div className="eyebrow text-white/42">Audit output preview</div>
        <h3 className="mt-2 text-2xl font-semibold tracking-normal text-white sm:text-3xl">A build map your team can act on.</h3>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <ScoreModule label="Manual work score" value="8.4/10" tone="amber" />
          <ScoreModule label="Data readiness" value="High" tone="emerald" />
          <ScoreModule label="First workflow" value="Weekly Signal" tone="blue" />
          <ScoreModule label="Approval risk" value="Low" tone="violet" />
        </div>
        <div className="mt-5 rounded-[1rem] border border-white/10 bg-black/34 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
            <MessageSquareText className="h-4 w-4 text-white/58" />
            Recommended quick wins
          </div>
          <div className="grid gap-2">
            {['Connect Shopify + Klaviyo revenue first', 'Create a paid-media anomaly queue', 'Add owner review before report send'].map((item) => (
              <div key={item} className="rounded-[0.8rem] border border-white/10 bg-white/[0.035] px-3 py-2 text-sm text-white/64">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ScoreModule({ label, value, tone }: { label: string; value: string; tone: ArtifactTone }) {
  const toneValues = toneMap[tone];

  return (
    <div className="rounded-[0.95rem] border border-white/10 bg-white/[0.035] p-4">
      <div className="text-[10px] font-bold uppercase tracking-[0.13em] text-white/36">{label}</div>
      <div className={`mt-2 text-xl font-semibold ${toneValues.text}`}>{value}</div>
    </div>
  );
}

export function OperationsDashboardPreview({ className = '' }: { className?: string }) {
  const dashboardStages: Array<{ label: string; value: string; icon: LucideIcon }> = [
    { label: 'Inputs', value: '8 sources connected', icon: Database },
    { label: 'Logic', value: 'Rules and prompts mapped', icon: GitBranch },
    { label: 'Outputs', value: '4 artifacts queued', icon: FileText },
  ];

  return (
    <div
      role="img"
      aria-label="Animated operations dashboard preview with connected sources, workflow state, and output queue"
      className={`relative overflow-hidden rounded-[1.35rem] border border-white/12 bg-black/50 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.42)] backdrop-blur-xl sm:p-6 ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(56,189,248,0.1),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.014))]" />
      <div className="relative z-10 grid gap-4 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="grid gap-3">
          {dashboardStages.map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-[0.9rem] border border-white/10 bg-white/[0.035] p-4">
              <div className="flex items-center gap-3">
                <Icon className="h-4 w-4 text-white/50" />
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.13em] text-white/34">{label}</div>
                  <div className="mt-1 text-sm font-semibold text-white/74">{value}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="relative min-h-[230px] overflow-hidden rounded-[1rem] border border-white/10 bg-black/34 p-4">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:32px_32px] opacity-40" />
          <div className="relative z-10 grid h-full grid-rows-[auto_1fr_auto] gap-4">
            <div className="grid grid-cols-3 gap-2">
              {['Collect', 'Interpret', 'Review'].map((item, index) => (
                <div key={item} className="rounded-[0.72rem] border border-white/10 bg-white/[0.035] px-3 py-2 text-center text-xs font-semibold text-white/62">
                  {index + 1}. {item}
                </div>
              ))}
            </div>
            <svg className="h-full min-h-28 w-full overflow-visible" viewBox="0 0 360 160" preserveAspectRatio="none">
              <path d="M24 126 C74 118 84 82 132 88 C174 94 188 44 230 52 C280 62 296 28 336 24" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="10" strokeLinecap="round" />
              <path data-gsap-line d="M24 126 C74 118 84 82 132 88 C174 94 188 44 230 52 C280 62 296 28 336 24" fill="none" stroke="rgba(226,232,240,0.88)" strokeWidth="3" strokeLinecap="round" />
              {[132, 230, 336].map((x, index) => (
                <rect key={x} x={x - 5} y={[83, 47, 19][index]} width="10" height="10" rx="2" fill="rgba(226,232,240,0.78)" />
              ))}
            </svg>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-[0.72rem] border border-white/10 bg-white/[0.035] px-3 py-2 text-xs text-white/62">Owner: Growth</div>
              <div className="rounded-[0.72rem] border border-white/10 bg-white/[0.035] px-3 py-2 text-xs text-white/62">State: Review</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
