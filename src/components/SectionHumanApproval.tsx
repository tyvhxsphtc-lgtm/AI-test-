import { ApprovalPipelineGraphic } from './OperatingArtifacts';

export function SectionHumanApproval() {
  return (
    <section className="relative overflow-hidden px-5 py-20 text-center sm:px-6 md:px-16 md:py-32 lg:px-20">
      <div className="premium-section-grid pointer-events-none absolute inset-0 opacity-18" />
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#818cf8]/34 to-transparent" />

      <div data-gsap-reveal className="relative z-10 mx-auto mb-10 max-w-4xl md:mb-14">
        <div className="eyebrow mb-5 text-[#a78bfa]">Control & security</div>
        <h2 className="mx-auto max-w-4xl font-heading text-[clamp(2.15rem,3.95vw,4rem)] font-bold leading-[1.04] tracking-normal text-white">
          Automation without giving AI the keys.
        </h2>
        <p className="lead-copy mx-auto mt-6 max-w-2xl">
          AI can prepare the work, but approval belongs to your team. Critical workflows include editable drafts, owner checkpoints, and logs before anything important goes live.
        </p>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <ApprovalPipelineGraphic />
      </div>
    </section>
  );
}
