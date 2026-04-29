import { motion } from 'motion/react';
import { ArrowUpRight, FileSearch, Inbox, MessageSquareReply, PieChart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadingVideo } from '../components/FadingVideo';
import { Navbar } from '../components/Navbar';
import { PageAtmosphere } from '../components/PageAtmosphere';
import {
  ApprovalPipelineGraphic,
  BeforeAfterArtifact,
  DataArtifactCard,
  SourceStrip,
  WorkflowMapGraphic,
} from '../components/OperatingArtifacts';

const workflows = [
  {
    eyebrow: 'Reporting',
    title: 'Weekly Signal',
    description: 'A cross-channel report, insight layer, and owner-ready summary every week.',
    source: 'Shopify + Ads + Email',
    metric: 'Revenue signal',
    status: 'Review packet',
    action: 'Send weekly',
    tone: 'blue' as const,
    icon: <PieChart className="h-4 w-4" />,
  },
  {
    eyebrow: 'Growth ops',
    title: 'Lead follow-up',
    description: 'Capture, enrich, route, and draft the first response before a lead goes stale.',
    source: 'Forms + CRM',
    metric: 'Response SLA',
    status: 'Draft reply',
    action: 'Approve send',
    tone: 'amber' as const,
    icon: <MessageSquareReply className="h-4 w-4" />,
  },
  {
    eyebrow: 'Support',
    title: 'Inbox triage',
    description: 'Classify, prioritize, and draft replies while keeping sensitive responses human-approved.',
    source: 'Inbox + helpdesk',
    metric: 'Urgency',
    status: 'Queued',
    action: 'Assign owner',
    tone: 'violet' as const,
    icon: <Inbox className="h-4 w-4" />,
  },
  {
    eyebrow: 'Paid media',
    title: 'Campaign recap',
    description: 'Launch notes, spend movement, performance readout, and next-action briefs.',
    source: 'Meta + Google',
    metric: 'ROAS / CPA',
    status: 'Recap ready',
    action: 'Share notes',
    tone: 'emerald' as const,
    icon: <FileSearch className="h-4 w-4" />,
  },
];

export function Workflows() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-black text-white font-body selection:bg-white/30 selection:text-white">
      <PageAtmosphere variant="workflows" opacity="opacity-26" />
      <Navbar />

      <section data-gsap-section className="relative overflow-hidden">
        <FadingVideo
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_094145_4a271a6c-3869-4f1c-8aa7-aeb0cb227994.mp4"
          className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none opacity-62"
        />
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/24 via-black/42 to-black" />

        <main className="relative z-10 flex min-h-screen flex-col justify-end px-5 pb-14 pt-32 sm:px-6 md:px-12 md:pb-16 lg:px-20">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-10 lg:grid-cols-[0.76fr_1.24fr] xl:grid-cols-[0.82fr_1.18fr]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75 }}
            >
              <div className="eyebrow mb-6 text-[#38bdf8]">Workflow systems</div>
              <h1 className="display-heading hero-heading text-white">
                Automated workflows. Real operating leverage.
              </h1>
              <p className="lead-copy mt-7 max-w-2xl">
                Streamline the recurring work behind ecommerce growth: reporting, triage, campaign recaps, lead response, and internal approvals.
              </p>

              <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <Link to="/signal" className="flex min-h-12 items-center justify-center gap-2 rounded-[1rem] bg-white px-7 py-4 text-sm font-semibold text-black transition-colors hover:bg-white/90">
                  See the flagship
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link to="/audit" className="liquid-glass flex min-h-12 items-center justify-center rounded-[1rem] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/[0.075]">
                  Request an audit
                </Link>
              </div>
            </motion.div>

            <WorkflowMapGraphic className="hidden min-w-0 lg:block" />
          </div>
        </main>
      </section>

      <section data-gsap-section className="relative z-10 px-5 py-20 sm:px-6 md:px-16 md:py-24 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <SourceStrip />
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {workflows.map((workflow) => (
              <DataArtifactCard key={workflow.title} {...workflow} />
            ))}
          </div>
        </div>
      </section>

      <section data-gsap-section className="relative z-10 px-5 pb-24 sm:px-6 md:px-16 lg:px-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.86fr_1.14fr]">
          <div data-gsap-reveal>
            <div className="eyebrow mb-5 text-white/45">Transformation</div>
            <h2 className="section-heading text-white">
              Automate the prep work. Keep the decisions human.
            </h2>
            <p className="lead-copy mt-6 max-w-xl">
              Each workflow is designed around owner review points, source-linked recommendations, and plain-English audit trails.
            </p>
          </div>
          <BeforeAfterArtifact />
        </div>
      </section>

      <section data-gsap-section className="relative z-10 px-5 pb-24 sm:px-6 md:px-16 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <ApprovalPipelineGraphic />
        </div>
      </section>
    </div>
  );
}
