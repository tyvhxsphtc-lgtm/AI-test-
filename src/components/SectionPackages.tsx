import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const packages = [
  {
    title: 'Workflow Audit',
    copy: 'Map the current process, quantify manual work, and choose the first build with the clearest ROI.',
    points: ['Strategy call', 'Systems map', 'Opportunity scorecard', 'First-build recommendation'],
    cta: 'Book an audit',
    href: '/audit',
    highlight: false,
  },
  {
    title: 'The Weekly Signal',
    copy: 'A custom weekly reporting workflow that connects your sources and drafts a reviewed decision packet.',
    points: ['Source integrations', 'Report artifact', 'Anomaly queue', 'Human approval layer'],
    cta: 'Build my signal',
    href: '/signal',
    highlight: true,
  },
  {
    title: 'Workflow Partner',
    copy: 'Ongoing systems work for teams that want to expand the operating layer across more recurring work.',
    points: ['New workflow builds', 'Prompt and logic tuning', 'API maintenance', 'Monthly optimization'],
    cta: 'Plan the roadmap',
    href: '/audit',
    highlight: false,
  },
];

export function SectionPackages() {
  return (
    <section className="relative overflow-hidden px-5 py-20 sm:px-6 md:px-16 md:py-28 lg:px-20">
      <div className="premium-section-grid pointer-events-none absolute inset-0 opacity-18" />
      <div data-gsap-reveal className="relative z-10 mx-auto mb-10 max-w-4xl text-center md:mb-14">
        <div className="eyebrow mb-5 text-white/46">How to start</div>
        <h2 className="section-heading text-white">
          Start with one workflow. Prove the value. Then scale the system.
        </h2>
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-3">
        {packages.map((item) => (
          <article
            key={item.title}
            data-gsap-card
            className={`relative flex min-h-[360px] flex-col overflow-hidden rounded-[1.5rem] border p-6 sm:p-7 ${
              item.highlight
                ? 'border-[#38bdf8]/28 bg-white/[0.07] shadow-[0_0_54px_rgba(56,189,248,0.12)]'
                : 'border-white/10 bg-white/[0.04]'
            }`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_88%_8%,rgba(56,189,248,0.13),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.016))]" />
            <div className="relative z-10">
              <h3 className="text-2xl font-semibold tracking-normal text-white sm:text-3xl">{item.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/62">{item.copy}</p>
              <ul className="mt-7 grid gap-3 text-sm text-white/75">
                {item.points.map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <span className="h-3 w-px bg-white/25" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative z-10 mt-auto pt-8">
              <Link
                to={item.href}
                className={`flex min-h-12 items-center justify-center gap-2 rounded-[1rem] px-6 py-4 text-sm font-semibold transition-colors ${
                  item.highlight ? 'bg-white text-black hover:bg-white/90' : 'liquid-glass text-white hover:bg-white/[0.075]'
                }`}
              >
                {item.cta}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
