import { FadingVideo } from './FadingVideo';

const atmosphereVideos = {
  signal: 'https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8',
  workflows: 'https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8',
  method: 'https://stream.mux.com/r6pXRAJb3005XEEbl1hYU1x01RFJDSn7KQApwNGgAHHbU.m3u8',
  audit: 'https://stream.mux.com/tLkHO1qZoaaQOUeVWo8hEBeGQfySP02EPS02BmnNFyXys.m3u8',
} as const;

type PageAtmosphereProps = {
  variant: keyof typeof atmosphereVideos;
  opacity?: string;
};

export function PageAtmosphere({ variant, opacity = 'opacity-32' }: PageAtmosphereProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black" aria-hidden="true">
      <div className="space-bg" />
      <div className="glow-focal opacity-75" />
      <FadingVideo
        src={atmosphereVideos[variant]}
        className={`absolute inset-0 h-full w-full object-cover ${opacity}`}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(56,189,248,0.12),transparent_30%),radial-gradient(circle_at_84%_28%,rgba(167,139,250,0.1),transparent_26%),linear-gradient(180deg,rgba(0,0,0,0.38),rgba(0,0,0,0.76)_52%,#000)]" />
      <div className="premium-section-grid absolute inset-0 opacity-20" />
    </div>
  );
}
