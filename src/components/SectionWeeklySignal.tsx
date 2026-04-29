import { motion } from 'motion/react';
import { ArrowUpRight, ClipboardCheck, FileText, SearchCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DataArtifactCard, SourceStrip, WeeklySignalPreview } from './OperatingArtifacts';

const signalSteps = [
  {
    eyebrow: '01 / Connect',
    title: 'Source data lands in one workflow',
    description: 'Shopify, paid media, Klaviyo, analytics, Sheets, and inbox context are read together instead of exported by hand.',
    tone: 'blue' as const,
    icon: <SearchCheck className="h-4 w-4" />,
  },
  {
    eyebrow: '02 / Interpret',
    title: 'The system finds what changed',
    description: 'The workflow compares week-over-week movement, flags anomalies, and drafts a plain-English explanation.',
    tone: 'violet' as const,
    icon: <FileText className="h-4 w-4" />,
  },
  {
    eyebrow: '03 / Approve',
    title: 'Your team reviews the narrative',
    description: 'Recommendations stay editable and source-linked before anything is sent to stakeholders or channels.',
    tone: 'emerald' as const,
    icon: <ClipboardCheck className="h-4 w-4" />,
  },
];

export function SectionWeeklySignal() {
  return (
    <section className="relative px-5 py-20 sm:px-6 md:px-16 md:py-28 lg:px-20">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14">
        <div data-gsap-reveal>
          <div className="eyebrow mb-5 text-[#38bdf8]">The flagship workflow</div>
          <h2 className="section-heading max-w-3xl text-white">
            The weekly report your team should not have to build by hand.
          </h2>
          <p className="lead-copy mt-6 max-w-2xl">
            The Weekly Signal connects your ecommerce and marketing data, identifies meaningful movement, drafts the insight layer, and prepares an owner-ready report for review.
          </p>
          <div className="mt-8">
            <Link
              to="/signal"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[1rem] bg-white px-7 py-4 text-sm font-semibold text-black transition-colors hover:bg-white/90 sm:w-auto"
            >
              Build my Weekly Signal
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
        >
          <WeeklySignalPreview />
        </motion.div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl">
        <SourceStrip />
      </div>

      <div className="mx-auto mt-8 grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-3">
        {signalSteps.map((step) => (
          <DataArtifactCard key={step.title} {...step} />
        ))}
      </div>
    </section>
  );
}
