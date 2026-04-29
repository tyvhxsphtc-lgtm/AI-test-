import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function SectionFinalCTA() {
  return (
    <section className="relative px-5 py-24 text-center sm:px-6 md:px-16 md:py-32 lg:px-20 flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 bg-black"></div>
      <video
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260306_074215_04640ca7-042c-45d6-bb56-58b1e8a42489.mp4"
        className="absolute inset-0 w-full h-full object-cover opacity-50 z-0"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
      />
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/34 via-black/36 to-black/72" />
      <div className="glow-focal"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.85 }}
        className="relative z-10 max-w-4xl"
      >
        <h2 className="section-heading text-white mb-8 text-balance">
          Claim your first workflow audit.
        </h2>
        <p className="lead-copy max-w-2xl mx-auto mb-12">
          Let's map the recurring work your team keeps rebuilding by hand, then identify the first AI-assisted workflow worth shipping.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
          <Link to="/audit" className="bg-white text-black rounded-[1rem] px-8 py-4 text-sm font-semibold flex min-h-12 items-center justify-center gap-2 transition-colors hover:bg-white/90 w-full sm:w-auto">
            Book a Workflow Audit
            <ArrowUpRight className="h-[18px] w-[18px]" strokeWidth={2.5} />
          </Link>
          <Link to="/signal" className="flex items-center justify-center gap-2.5 text-sm font-medium text-white/90 hover:text-white transition-opacity w-full sm:w-auto">
            See The Weekly Signal
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
