import { ClipboardCheck, GitBranch, Signal } from 'lucide-react';
import { DataArtifactCard } from './OperatingArtifacts';

const cards = [
  {
    eyebrow: 'Flagship',
    title: 'Weekly Signal',
    description: 'A weekly performance report with source-linked insights, anomalies, owners, and recommended actions.',
    source: 'Shopify + Ads + Email',
    metric: 'Revenue movement',
    status: 'Report draft',
    action: 'Approve before send',
    tone: 'blue' as const,
    icon: <Signal className="h-4 w-4" />,
  },
  {
    eyebrow: 'Systems',
    title: 'Workflow automation',
    description: 'Repeatable workflows for lead follow-up, inbox triage, campaign recaps, product audits, and internal ops.',
    source: 'APIs + inboxes',
    metric: 'Hours removed',
    status: 'Action queue',
    action: 'Route to owner',
    tone: 'violet' as const,
    icon: <GitBranch className="h-4 w-4" />,
  },
  {
    eyebrow: 'Control',
    title: 'Human by design',
    description: 'AI drafts and recommends while approval gates, editable outputs, and logs keep the final decision human.',
    source: 'Review layer',
    metric: 'Approval trail',
    status: 'Human review',
    action: 'Log decision',
    tone: 'emerald' as const,
    icon: <ClipboardCheck className="h-4 w-4" />,
  },
];

export function Capabilities() {
  return (
    <div className="relative z-10 flex min-h-0 flex-col px-5 py-20 sm:px-6 md:min-h-screen md:px-16 md:py-28 lg:px-20">
      <div data-gsap-reveal className="mb-10 max-w-4xl text-center sm:text-left md:mb-auto">
        <div className="eyebrow mb-5 text-[#38bdf8]">Capabilities</div>
        <h2 className="section-heading text-white">
          Operations evolved into reviewed workflows.
        </h2>
        <p className="lead-copy mt-6 max-w-2xl">
          We design the operating layer around the work your team already repeats: reporting, triage, follow-up, recaps, review, and handoff.
        </p>
      </div>

      <div className="grid w-full max-w-7xl flex-1 grid-cols-1 gap-4 md:grid-cols-3 md:pt-16">
        {cards.map((card) => (
          <DataArtifactCard key={card.title} {...card} className="min-h-[300px] sm:min-h-[340px]" />
        ))}
      </div>
    </div>
  );
}
