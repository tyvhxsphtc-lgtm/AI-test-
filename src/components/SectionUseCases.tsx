import {
  FileSearch,
  Inbox,
  MessageSquareReply,
  PackageSearch,
  PieChart,
  UserRoundPlus,
} from 'lucide-react';
import { DataArtifactCard } from './OperatingArtifacts';

const cases = [
  {
    eyebrow: 'Reporting',
    title: 'Weekly performance reports',
    description: 'Cross-channel movement summarized into a review-ready weekly packet with owners and next actions.',
    source: 'Shopify + Ads + Email',
    metric: 'ROAS / revenue',
    confidence: '92%',
    owner: 'Growth',
    status: 'Draft packet',
    action: 'Review Monday',
    tone: 'blue' as const,
    icon: <PieChart className="h-4 w-4" />,
  },
  {
    eyebrow: 'Sales ops',
    title: 'Lead intake + follow-up',
    description: 'New leads are enriched, routed, scored, and turned into first-response drafts for approval.',
    source: 'Forms + CRM',
    metric: 'Response SLA',
    confidence: '88%',
    owner: 'Sales',
    status: 'Needs approval',
    action: 'Send draft',
    tone: 'amber' as const,
    icon: <UserRoundPlus className="h-4 w-4" />,
  },
  {
    eyebrow: 'Support',
    title: 'Inbox triage',
    description: 'Tickets are classified by urgency, issue type, and recommended reply while sensitive responses stay human-reviewed.',
    source: 'Gmail + Helpdesk',
    metric: 'Priority',
    confidence: '94%',
    owner: 'CX',
    status: 'Queued',
    action: 'Assign owner',
    tone: 'violet' as const,
    icon: <Inbox className="h-4 w-4" />,
  },
  {
    eyebrow: 'Paid media',
    title: 'Campaign recaps',
    description: 'Spend shifts, creative fatigue, and performance changes become concise launch or post-campaign summaries.',
    source: 'Meta + Google',
    metric: 'CPA / CTR',
    confidence: '91%',
    owner: 'Media',
    status: 'Action list',
    action: 'Refresh creative',
    tone: 'emerald' as const,
    icon: <FileSearch className="h-4 w-4" />,
  },
  {
    eyebrow: 'Ecommerce',
    title: 'Product page audits',
    description: 'Traffic, add-to-cart movement, pricing, inventory, and competitor notes get surfaced as an audit queue.',
    source: 'Shopify + GA4',
    metric: 'ATC rate',
    confidence: '86%',
    owner: 'Merch',
    status: 'Investigate',
    action: 'Audit PDP',
    tone: 'rose' as const,
    icon: <PackageSearch className="h-4 w-4" />,
  },
  {
    eyebrow: 'Voice of customer',
    title: 'Review mining',
    description: 'Recent reviews are grouped into themes, sentiment, product issues, and copy ideas for the right team.',
    source: 'Reviews + Slack',
    metric: 'Theme count',
    confidence: '89%',
    owner: 'Product',
    status: 'Tagged',
    action: 'Share summary',
    tone: 'violet' as const,
    icon: <MessageSquareReply className="h-4 w-4" />,
  },
];

export function SectionUseCases() {
  return (
    <section className="relative overflow-hidden px-5 py-20 sm:px-6 md:px-16 md:py-28 lg:px-20">
      <div className="premium-section-grid pointer-events-none absolute inset-0 opacity-22" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div data-gsap-reveal className="mb-10 max-w-4xl md:mb-14">
          <div className="eyebrow mb-5 text-white/46">Use cases</div>
          <h2 className="section-heading text-white">Built for the repetitive work behind growth.</h2>
          <p className="lead-copy mt-6 max-w-2xl">
            These are not dashboard mockups. They are operational artifacts your team can review, edit, assign, and actually use.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {cases.map((useCase) => (
            <DataArtifactCard key={useCase.title} {...useCase} />
          ))}
        </div>
      </div>
    </section>
  );
}
