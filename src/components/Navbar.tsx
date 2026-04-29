import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed left-0 top-4 z-50 grid w-full grid-cols-[1fr_auto] items-center px-4 md:top-6 md:px-12 lg:grid-cols-[1fr_auto_1fr]">
        <div className="hidden lg:block" aria-hidden="true" />

        {/* Center: Desktop links */}
        <div className="hidden lg:flex items-center liquid-glass p-1.5 gap-1">
          <Link to="/" className="px-4 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors">Home</Link>
          <Link to="/signal" className="px-4 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors">Signal</Link>
          <Link to="/workflows" className="px-4 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors">Workflows</Link>
          <Link to="/method" className="px-4 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors">Method</Link>
          <Link to="/audit" className="px-4 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors">Audit</Link>
          <Link to="/audit" className="ml-2 bg-white text-black px-5 py-2 text-sm font-semibold rounded-[0.95rem] flex items-center gap-2 whitespace-nowrap cursor-pointer hover:bg-white/90 transition-colors">
            Request Audit
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
          </Link>
        </div>

        {/* Mobile: Hamburger Button */}
        <button 
          aria-label="Open navigation menu"
          className="lg:hidden w-10 h-10 liquid-glass flex items-center justify-center shrink-0 hover:scale-105 transition-transform"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu className="h-5 w-5 text-white/90" />
        </button>

        {/* Right: Spacer (For exact centering on desktop) */}
        <div className="hidden lg:block" aria-hidden="true" />
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-3xl flex flex-col p-6"
          >
            <div className="mb-12 flex justify-end">
              <button 
                aria-label="Close navigation menu"
                className="w-10 h-10 liquid-glass flex items-center justify-center shrink-0"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="h-5 w-5 text-white/90" />
              </button>
            </div>
            <div className="flex flex-col gap-6 text-2xl font-semibold text-white/90">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
              <Link to="/signal" onClick={() => setIsMobileMenuOpen(false)}>Signal</Link>
              <Link to="/workflows" onClick={() => setIsMobileMenuOpen(false)}>Workflows</Link>
              <Link to="/method" onClick={() => setIsMobileMenuOpen(false)}>Method</Link>
              <Link to="/audit" onClick={() => setIsMobileMenuOpen(false)}>Audit</Link>
            </div>
            <div className="mt-auto pb-4">
              <Link to="/audit" onClick={() => setIsMobileMenuOpen(false)} className="w-full bg-white text-black py-4 text-base font-semibold rounded-[1rem] flex items-center justify-center gap-2">
                Request Audit
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
