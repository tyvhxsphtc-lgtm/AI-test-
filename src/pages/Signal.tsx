import { motion } from 'motion/react';
import { ArrowUpRight, ClipboardCheck, ListChecks, MailCheck, SearchCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadingVideo } from '../components/FadingVideo';
import { Navbar } from '../components/Navbar';
import { PageAtmosphere } from '../components/PageAtmosphere';
import {
  ApprovalPipelineGraphic,
  DataArtifactCard,
  SourceStrip,
  WeeklySignalPreview,
  WorkflowMapGraphic,
} from '../components/OperatingArtifacts';

const modules = [
  {
    eyebrow: 'Module',
    title: 'Revenue snapshot',
    description: 'A short readout of revenue movement, paid media impact, email contribution, and conversion changes.',
    source: 'Shopify + GA4',
    metric: 'Revenue / CVR',
    status: 'Weekly read',
    tone: 'blue' as const,
    icon: <SearchCheck className="h-4 w-4" />,
  },
  {
    eyebrow: 'Module',
    title: 'Paid media watchlist',
    description: 'Campaigns with drift, spend waste, creative fatigue, or high-click/low-conversion behavior are surfaced first.',
    source: 'Meta + Google',
    metric: 'ROAS / CPA',
    status: 'Watchlist',
    tone: 'amber' as const,
    icon: <ListChecks className="h-4 w-4" />,
  },
  {
    eyebrow: 'Module',
    title: 'Recommended actions',
    description: 'The workflow drafts owner-ready next steps with confidence, source context, and the right review status.',
    source: 'All channels',
    metric: 'Owner queue',
    status: 'Needs review',
    tone: 'violet' as const,
    icon: <ClipboardCheck className="h-4 w-4" />,
  },
  {
    eyebrow: 'Module',
    title: 'Send-ready summary',
    description: 'Once approved, the report can become an email, Slack update, Doc recap, or internal task packet.',
    source: 'Gmail + Slack',
    metric: 'Delivery',
    status: 'Approved',
    tone: 'emerald' as const,
    icon: <MailCheck className="h-4 w-4" />,
  },
];

export function Signal() {
  return (
    <div className="premium-page relative min-h-screen overflow-x-hidden text-white font-body selection:bg-white/30 selection:text-white">
      <PageAtmosphere variant="signal" opacity="opacity-24" />
      <Navbar />

      <section data-gsap-section className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-6 md:px-16 lg:px-20">
        <FadingVideo
          src="https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"
          className="absolute inset-0 z-0 h-full w-full object-cover opacity-42"
        />
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/42 via-black/40 to-black" />
        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.86fr_1.14fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
          >
            <div className="eyebrow mb-6 text-[#38bdf8]">Weekly Signal</div>
            <h1 className="display-heading hero-heading text-white">
              A reviewed weekly decision packet.
            </h1>
            <p className="lead-copy mt-7 max-w-2xl">
              The Signal is a productized workflow that connects your source data, explains what changed, drafts recommendations, and keeps a human reviewer in front of the output.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/audit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[1rem] bg-white px-7 py-4 text-sm font-semibold text-black">
                Start with an audit
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link to="/method" className="liquid-glass inline-flex min-h-12 items-center justify-center rounded-[1rem] px-7 py-4 text-sm font-semibold text-white">
                See the method
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
            className="min-w-0"
          >
            <WeeklySignalPreview />
          </motion.div>
        </div>
      </section>

      <section data-gsap-section className="relative z-10 px-5 py-20 sm:px-6 md:px-16 md:py-24 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <SourceStrip />
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {modules.map((module) => (
              <DataArtifactCard key={module.title} {...module} />
            ))}
          </div>
        </div>
      </section>

      <section data-gsap-section className="relative z-10 px-5 py-20 sm:px-6 md:px-16 md:py-28 lg:px-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.78fr_1.22fr] xl:grid-cols-[0.86fr_1.14fr]">
          <div data-gsap-reveal>
            <div className="eyebrow mb-5 text-white/45">Report flow</div>
            <h2 className="section-heading text-white">
              Source data becomes decisions.
            </h2>
            <p className="lead-copy mt-6 max-w-xl">
              The output is not another dashboard. It is a weekly operating artifact: what happened, why it likely happened, and what your team should review next.
            </p>
          </div>
          <WorkflowMapGraphic />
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
