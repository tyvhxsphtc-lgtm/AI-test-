import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export function SectionFAQ() {
  const faqs = [
    {
      q: "What systems do you integrate with?",
      a: "We integrate with Shopify, Meta Ads, Google Ads, Klaviyo, GA4, Google Sheets, Slack, Gmail, and any platform with an open API."
    },
    {
      q: "Is my data secure?",
      a: "Yes. We use n8n to orchestrate workflows, which means data is processed securely. We don't train public AI models on your proprietary data."
    },
    {
      q: "How long does implementation take?",
      a: "A standard Weekly Signal setup takes 2-3 weeks from kick-off to the first automated report landing in your inbox."
    },
    {
      q: "Do I need to know how to code?",
      a: "No. We build, test, and deploy the entire system for you. You just need to know how to read your new reports and click 'Approve'."
    }
  ];

  return (
    <section className="relative px-6 md:px-16 lg:px-20 py-24 flex flex-col justify-center overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.7 }}
        className="mb-12 md:mb-16"
      >
        <div className="eyebrow mb-5 text-white/40">Answers</div>
        <h2 className="section-heading text-white">
          Common Questions
        </h2>
      </motion.div>

      <div className="max-w-4xl w-full flex flex-col gap-4">
        {faqs.map((faq, i) => (
          <motion.div
            key={faq.q}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
          >
            <FAQItem question={faq.q} answer={faq.a} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="liquid-glass !rounded-2xl overflow-hidden transition-colors duration-300 hover:bg-white/[0.055]">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 sm:px-6 py-5 text-left flex items-center justify-between gap-4 z-10 relative cursor-pointer"
      >
        <span className="text-base font-semibold text-white sm:text-xl">{question}</span>
        {isOpen ? <Minus className="h-5 w-5 text-white/50 shrink-0" /> : <Plus className="h-5 w-5 text-white/50 shrink-0" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-6 pb-6 text-sm text-white/70 font-body font-light leading-snug">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
