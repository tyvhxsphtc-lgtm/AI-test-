import { BeforeAfterArtifact } from './OperatingArtifacts';

export function SectionBeforeAfter() {
  return (
    <section className="relative z-10 overflow-hidden px-5 py-20 sm:px-6 md:px-16 md:py-28 lg:px-20">
      <div className="absolute inset-x-0 top-12 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="mx-auto max-w-7xl">
        <div data-gsap-reveal className="mx-auto mb-10 max-w-4xl text-center md:mb-14">
          <div className="eyebrow mb-5 text-amber-200/75">Operating rhythm</div>
          <h2 className="section-heading text-white">
            From scattered manual prep to one calm review rhythm.
          </h2>
          <p className="lead-copy mx-auto mt-6 max-w-2xl">
            The point is not to replace judgment. It is to remove the repetitive prep work around the decisions your team already makes.
          </p>
        </div>

        <BeforeAfterArtifact />
      </div>
    </section>
  );
}
