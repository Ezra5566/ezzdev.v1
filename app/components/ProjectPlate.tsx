import type { WorkProject } from "../../lib/work";

/**
 * The branded plate every project shares. It composes the project's own
 * wordmark, accent and identifiers into the same frame, so the covers read as
 * one system rather than five unrelated screenshots — and it doubles as the
 * loading state while a clip or poster arrives.
 */
export default function ProjectPlate({
  project,
  className = "",
  large = false,
}: {
  project: WorkProject;
  className?: string;
  large?: boolean;
}) {
  const { plate } = project;
  const wordmark =
    large
      ? plate.lines.length > 2
        ? "text-[clamp(2rem,6vw,4.8rem)]"
        : "text-[clamp(2.6rem,9vw,7rem)]"
      : plate.lines.length > 2
        ? "text-[clamp(1.4rem,5vw,3rem)]"
        : "text-[clamp(1.7rem,7vw,3.6rem)]";

  return (
    <div
      aria-hidden="true"
      className={`relative h-full w-full overflow-hidden bg-[#0b0b0b] ${className}`}
      style={{ ["--project-accent" as string]: project.accent }}
    >
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />
      <div
        className="absolute -right-10 top-0 h-full w-[38%] -skew-x-12 opacity-90"
        style={{ backgroundColor: project.accent }}
      />
      <div className="absolute -left-6 bottom-[-30%] h-[65%] w-[52%] rotate-6 border border-white/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

      <div
        className={`relative flex h-full flex-col justify-between ${
          large ? "p-7 lg:p-10" : "p-5 pt-12 lg:p-6 lg:pt-14"
        }`}
      >
        <div
          className={`flex items-start justify-between gap-4 font-mono tracking-[0.24em] text-white/45 ${
            large ? "text-[10px] lg:text-[11px]" : "text-[9px]"
          }`}
        >
          <span>{plate.metaLeft}</span>
          <span>{plate.metaRight}</span>
        </div>

        <div className="relative">
          <span
            className={`font-mono tracking-[0.3em] ${
              large ? "text-[11px] lg:text-xs" : "text-[10px]"
            }`}
            style={{ color: project.accent }}
          >
            {plate.kicker}
          </span>
          <div
            className={`mt-2 font-mono font-bold leading-[0.82] tracking-tight text-white ${wordmark}`}
          >
            {plate.lines.map((line, index) => (
              <span key={line} className="block">
                {index === plate.accentLine ? (
                  <span style={{ color: project.accent }}>{line}</span>
                ) : (
                  line
                )}
              </span>
            ))}
          </div>
        </div>

        <div
          className={`flex items-end justify-between gap-4 font-mono tracking-[0.2em] text-white/40 ${
            large ? "text-[10px] lg:text-[11px]" : "text-[9px]"
          }`}
        >
          <span>{plate.footLeft}</span>
          <span className="shrink-0">{plate.footRight}</span>
        </div>
      </div>
    </div>
  );
}
