import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { AuditOutputPreview, DataArtifactCard } from '../components/OperatingArtifacts';
import { PageAtmosphere } from '../components/PageAtmosphere';

const deliverables = [
  'Current workflow map',
  'Automation opportunity scorecard',
  'Highest-ROI first build recommendation',
  'Data source and access checklist',
  'Implementation timeline',
  'Risk and approval plan',
];

const nextSteps = [
  {
    eyebrow: 'Step 01',
    title: 'Map the manual work',
    description: 'We identify the repeated reporting, triage, recap, or follow-up work that is draining the most time.',
    status: 'Discovery',
    tone: 'blue' as const,
  },
  {
    eyebrow: 'Step 02',
    title: 'Score the first workflow',
    description: 'Each opportunity is scored by value, data readiness, complexity, approval risk, and implementation effort.',
    status: 'Scorecard',
    tone: 'amber' as const,
  },
  {
    eyebrow: 'Step 03',
    title: 'Leave with a build map',
    description: 'You get the workflow shape, access checklist, review gates, timeline, and the first practical next move.',
    status: 'Build plan',
    tone: 'emerald' as const,
  },
];

export function Audit() {
  return (
    <div className="premium-page relative min-h-screen overflow-x-hidden text-white font-body selection:bg-white/30 selection:text-white">
      <PageAtmosphere variant="audit" opacity="opacity-24" />
      <Navbar />

      <section data-gsap-section className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-6 md:px-16 md:pt-36 lg:px-20">
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
          >
            <div className="eyebrow mb-6 text-amber-200/85">Workflow Audit</div>
            <h1 className="display-heading hero-heading text-white">
              Find the first automation worth building.
            </h1>
            <p className="lead-copy mt-7 max-w-2xl">
              A focused strategy session for ecommerce and marketing teams that want useful automation without buying a giant platform or guessing where to start.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {deliverables.map((item) => (
                <div key={item} data-gsap-card className="flex items-center gap-3 rounded-[1rem] border border-white/10 bg-white/[0.045] p-4">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                  <span className="text-sm text-white/75">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: 'easeOut' }}
            className="liquid-glass-strong rounded-[1.75rem] p-5 sm:p-7"
          >
            <div className="mb-6 border-b border-white/10 pb-5">
              <div className="eyebrow text-white/45">Request a build map</div>
              <h2 className="mt-3 text-3xl font-semibold tracking-normal text-white">Audit intake</h2>
            </div>
            <form className="grid grid-cols-1 gap-4">
              {['Name', 'Email', 'Company', 'Website'].map((label) => (
                <label key={label} className="block">
                  <span className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-white/40">{label}</span>
                  <input
                    className="min-h-12 w-full rounded-[1rem] border border-white/10 bg-black/45 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-[#38bdf8]/60"
                    placeholder={label}
                  />
                </label>
              ))}
              <label className="block">
                <span className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-white/40">What feels most manual?</span>
                <textarea
                  className="min-h-32 w-full resize-none rounded-[1rem] border border-white/10 bg-black/45 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-white/25 focus:border-[#38bdf8]/60"
                  placeholder="Reporting, inbox triage, campaign recaps, product audits..."
                />
              </label>
              <button type="button" className="mt-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-[1rem] bg-white px-7 py-4 text-sm font-semibold text-black" aria-label="Submit audit request">
                Submit audit request
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <section data-gsap-section className="relative z-10 px-5 pb-24 sm:px-6 md:px-16 lg:px-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <AuditOutputPreview />
          <div data-gsap-reveal>
            <div className="eyebrow mb-5 text-white/45">What happens next</div>
            <h2 className="section-heading text-white">
              A clear path before a build starts.
            </h2>
            <p className="lead-copy mt-6 max-w-xl">
              You leave with a practical map: what to automate first, what access is needed, where human approval belongs, and how the workflow should prove ROI.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-3">
          {nextSteps.map((step) => (
            <DataArtifactCard key={step.title} {...step} />
          ))}
        </div>
      </section>
    </div>
  );
}
