import { motion } from 'motion/react';
import { ArrowUpRight, Map, RefreshCw, ShieldCheck, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { ApprovalPipelineGraphic, DataArtifactCard, WorkflowMapGraphic } from '../components/OperatingArtifacts';
import { PageAtmosphere } from '../components/PageAtmosphere';

const phases = [
  {
    eyebrow: '01',
    title: 'Map',
    description: 'Document the current manual workflow, data sources, approvals, edge cases, and business rules.',
    status: 'Discovery',
    action: 'Find the bottleneck',
    tone: 'blue' as const,
    icon: <Map className="h-4 w-4" />,
  },
  {
    eyebrow: '02',
    title: 'Build',
    description: 'Connect the data flow, prompt layer, exception handling, and review checkpoints around one workflow.',
    status: 'System design',
    action: 'Ship the first build',
    tone: 'violet' as const,
    icon: <Wrench className="h-4 w-4" />,
  },
  {
    eyebrow: '03',
    title: 'Review',
    description: 'Run the workflow against real weeks, compare output quality, and tune the decision layer.',
    status: 'Human gate',
    action: 'Approve outputs',
    tone: 'emerald' as const,
    icon: <ShieldCheck className="h-4 w-4" />,
  },
  {
    eyebrow: '04',
    title: 'Optimize',
    description: 'Turn the workflow into a durable operating rhythm with owners, maintenance notes, and expansion paths.',
    status: 'Iteration',
    action: 'Scale safely',
    tone: 'amber' as const,
    icon: <RefreshCw className="h-4 w-4" />,
  },
];

const principles = [
  'Human approval by default',
  'Source-linked outputs',
  'Small systems before big platforms',
  'Readable workflows your team can understand',
];

export function Method() {
  return (
    <div className="premium-page relative min-h-screen overflow-x-hidden text-white font-body selection:bg-white/30 selection:text-white">
      <PageAtmosphere variant="method" opacity="opacity-28" />
      <Navbar />

      <section data-gsap-section className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-6 md:px-16 md:pt-36 lg:px-20">
        <div className="premium-section-grid pointer-events-none absolute inset-0 opacity-28" />
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.78fr_1.22fr] xl:grid-cols-[0.82fr_1.18fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
          >
            <div className="eyebrow mb-6 text-[#a78bfa]">Method</div>
            <h1 className="display-heading hero-heading text-white">
              Premium automation, built like an operating system.
            </h1>
            <p className="lead-copy mt-7 max-w-2xl">
              The work is part strategy, part systems design, part implementation. The goal is a workflow that feels calm because the messy decisions have already been accounted for.
            </p>
            <Link to="/audit" className="mt-9 inline-flex min-h-12 items-center justify-center gap-2 rounded-[1rem] bg-white px-7 py-4 text-sm font-semibold text-black">
              Plan my workflow
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>
          <WorkflowMapGraphic className="lg:min-w-0" />
        </div>
      </section>

      <section data-gsap-section className="relative z-10 px-5 py-16 sm:px-6 md:px-16 lg:px-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {phases.map((phase) => (
            <DataArtifactCard key={phase.title} {...phase} />
          ))}
        </div>
      </section>

      <section data-gsap-section className="relative z-10 px-5 py-20 sm:px-6 md:px-16 md:py-24 lg:px-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <ApprovalPipelineGraphic />
          <div data-gsap-reveal>
            <div className="eyebrow mb-5 text-white/45">Principles</div>
            <h2 className="section-heading text-white">
              Less theater. More useful systems.
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {principles.map((principle) => (
                <div key={principle} className="rounded-[1.1rem] border border-white/10 bg-white/[0.045] p-5">
                  <ShieldCheck className="mb-4 h-5 w-5 text-emerald-300" />
                  <div className="text-sm font-semibold leading-snug text-white/84">{principle}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
