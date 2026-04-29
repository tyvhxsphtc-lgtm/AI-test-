import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Capabilities } from '../components/Capabilities';
import { FadingVideo } from '../components/FadingVideo';
import { SectionWeeklySignal } from '../components/SectionWeeklySignal';
import { SectionBeforeAfter } from '../components/SectionBeforeAfter';
import { SectionWorkflowDiagram } from '../components/SectionWorkflowDiagram';
import { SectionUseCases } from '../components/SectionUseCases';
import { SectionHumanApproval } from '../components/SectionHumanApproval';
import { SectionPackages } from '../components/SectionPackages';
import { SectionFAQ } from '../components/SectionFAQ';
import { SectionFinalCTA } from '../components/SectionFinalCTA';

export function Home() {
  return (
    <div className="bg-black min-h-screen overflow-x-hidden text-white font-body selection:bg-white/30 selection:text-white">
      <Navbar />

      {/* Section 1 - Hero */}
      <section data-gsap-section className="relative md:min-h-screen flex flex-col overflow-hidden">
        <div className="space-bg"></div>
        <div className="glow-focal"></div>
        <FadingVideo
          src="https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8"
          className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
          style={{ width: "120%", height: "120%" }}
        />
        <div className="relative z-10 flex-1 flex flex-col">
          <Hero />
        </div>
      </section>

      {/* Section 2 - Capabilities */}
      <section data-gsap-section className="relative md:min-h-screen flex flex-col overflow-hidden">
        <div className="space-bg"></div>
        <div className="glow-focal"></div>
        <FadingVideo
          src="https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <Capabilities />
      </section>

      {/* New Sections */}
      <div data-gsap-section className="relative z-10 bg-black">
        <SectionWeeklySignal />
      </div>

      <section data-gsap-section className="relative md:min-h-screen flex flex-col overflow-hidden">
        <div className="space-bg"></div>
        <div className="glow-focal"></div>
        <FadingVideo
          src="https://stream.mux.com/tLkHO1qZoaaQOUeVWo8hEBeGQfySP02EPS02BmnNFyXys.m3u8"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />
        <SectionBeforeAfter />
      </section>

      <section data-gsap-section className="relative flex flex-col overflow-hidden">
        <div className="space-bg"></div>
        <div className="glow-focal"></div>
        <FadingVideo
          src="https://stream.mux.com/r6pXRAJb3005XEEbl1hYU1x01RFJDSn7KQApwNGgAHHbU.m3u8"
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-40"
        />
        <div className="relative z-10">
          <SectionWorkflowDiagram />
        </div>
      </section>

      <section data-gsap-section className="relative md:min-h-screen flex flex-col justify-center overflow-hidden">
        <div className="space-bg"></div>
        <div className="glow-focal"></div>
        <FadingVideo
          src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8"
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-50"
        />
        <div className="relative z-10">
          <SectionUseCases />
        </div>
      </section>

      <section data-spline-scroll-section className="relative overflow-visible bg-black">
        <div className="sticky top-0 z-0 hidden h-screen w-full overflow-hidden md:block">
          <div className="absolute inset-0 bg-black" />
          <FadingVideo
            src="https://stream.mux.com/QgTir2Bu4u6d01CqyKEBCks68PIm2nCM7vhwXgenS00tw.m3u8"
            className="absolute inset-0 h-full w-full object-cover opacity-72"
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,transparent_0%,rgba(0,0,0,0.08)_42%,rgba(0,0,0,0.58)_88%),linear-gradient(180deg,rgba(0,0,0,0.5),rgba(0,0,0,0.08)_42%,rgba(0,0,0,0.72))]" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black via-black/72 to-transparent" />
        </div>
        <div className="pointer-events-none absolute inset-0 z-0 block md:hidden">
          <FadingVideo
            src="https://stream.mux.com/QgTir2Bu4u6d01CqyKEBCks68PIm2nCM7vhwXgenS00tw.m3u8"
            className="absolute inset-0 h-full w-full object-cover opacity-42"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(255,255,255,0.08),transparent_36%),linear-gradient(180deg,#000,rgba(0,0,0,0.72),#000)]" />
        </div>
        <div className="relative z-10 md:-mt-[100vh]">
          <SectionHumanApproval />
          <SectionPackages />
          <SectionFAQ />
        </div>
      </section>

      <div data-gsap-section className="relative z-10 bg-black">
        <SectionFinalCTA />
      </div>
    </div>
  );
}
