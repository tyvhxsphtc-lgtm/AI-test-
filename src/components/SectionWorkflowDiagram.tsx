import { WorkflowMapGraphic } from './OperatingArtifacts';

export function SectionWorkflowDiagram() {
  return (
    <section className="relative overflow-hidden px-5 py-20 sm:px-6 md:px-16 md:py-28 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div data-gsap-reveal className="mx-auto mb-10 max-w-4xl text-center md:mb-14">
          <div className="eyebrow mb-5 text-white/46">Architecture</div>
          <h2 className="section-heading text-white">Messy inputs become reviewed outputs.</h2>
          <p className="lead-copy mx-auto mt-6 max-w-2xl">
            Every build is designed as a source-to-output workflow: collect the recurring inputs, interpret what matters, route the review, and ship the right artifact to the right place.
          </p>
        </div>

        <WorkflowMapGraphic />
      </div>
    </section>
  );
}
