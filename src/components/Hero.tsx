import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { OperationsDashboardPreview, SourceStrip } from './OperatingArtifacts';

export function Hero() {
  const item = {
    hidden: { opacity: 0, y: 22 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: 'easeOut' } },
  };

  return (
    <main className="relative flex min-h-[100svh] w-full flex-1 items-center overflow-hidden px-4 pb-12 pt-24 sm:px-6 sm:pt-32 lg:px-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(56,189,248,0.13),transparent_28%),radial-gradient(circle_at_82%_18%,rgba(167,139,250,0.11),transparent_24%),linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.62))]" />

      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.1, delayChildren: 0.15 }}
        className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14"
      >
        <div className="text-center lg:text-left">
          <motion.div variants={item} className="mb-6 flex items-center justify-center gap-3 lg:justify-start">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#38bdf8]" />
            <span className="eyebrow text-white/58">AI workflow strategy</span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#38bdf8]" />
          </motion.div>

          <motion.h1 variants={item} className="display-heading hero-heading mx-auto text-white drop-shadow-2xl lg:mx-0">
            Turn manual workflows into reviewed AI systems.
          </motion.h1>

          <motion.p variants={item} className="lead-copy mx-auto mt-7 max-w-2xl lg:mx-0">
            Connect the tools your team already uses. Turn recurring work into report drafts, action queues, and approval-ready outputs.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex w-full flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <motion.div whileHover={{ y: -1, scale: 1.01 }} whileTap={{ scale: 0.99 }} className="w-full sm:w-auto">
              <Link
                to="/audit"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-[1rem] bg-white px-7 py-4 text-sm font-semibold text-black shadow-[0_0_28px_rgba(255,255,255,0.16)] transition-colors hover:bg-white/90 sm:w-auto"
              >
                Request a workflow audit
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -1, scale: 1.01 }} whileTap={{ scale: 0.99 }} className="w-full sm:w-auto">
              <Link
                to="/signal"
                className="liquid-glass flex min-h-12 w-full items-center justify-center gap-2 rounded-[1rem] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/[0.075] sm:w-auto"
              >
                See the Weekly Signal
                <ArrowDown className="h-4 w-4" strokeWidth={2.4} />
              </Link>
            </motion.div>
          </motion.div>

        </div>

        <motion.div variants={item} className="min-w-0">
          <OperationsDashboardPreview />
          <SourceStrip className="mt-4" />
        </motion.div>
      </motion.div>
    </main>
  );
}
