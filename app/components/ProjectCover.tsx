import type { WorkProject } from "../../lib/work";
import WorkMedia from "./WorkMedia";
import ProjectPlate from "./ProjectPlate";

/**
 * The visual for a project: the shared brand plate underneath, the captured
 * media on top. The plate is what the reader sees before a poster or clip
 * decodes, so every cover starts branded instead of empty.
 */
export default function ProjectCover({
  project,
  className = "",
  eager = false,
  showStatus = true,
  still = false,
  large = false,
}: {
  project: WorkProject;
  className?: string;
  eager?: boolean;
  showStatus?: boolean;
  /** Show the poster instead of loading the clip. */
  still?: boolean;
  /** Scale the typographic plate for a full-width case-study cover. */
  large?: boolean;
}) {
  const cover = project.cover;
  const poster = cover?.poster;

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#0b0b0b] ${className}`}
      style={{ ["--project-accent" as string]: project.accent }}
    >
      <ProjectPlate project={project} large={large} />

      {cover && (
        <div className="absolute inset-0">
          {cover.type === "image" || (still && poster) ? (
            <img
              src={cover.type === "image" ? cover.src : (poster as string)}
              alt={cover.alt}
              loading={eager ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={eager ? "high" : "auto"}
              className="h-full w-full object-cover"
            />
          ) : (
            <WorkMedia
              media={cover}
              eager={eager}
              className="absolute inset-0"
              mediaClassName="h-full w-full object-cover"
            />
          )}
        </div>
      )}

      {showStatus && <StatusChip project={project} />}
      {showStatus && (
        <span className="absolute bottom-3 right-3 z-10 hidden items-center gap-2 border border-white/15 bg-black/55 px-2 py-1 font-mono text-[9px] tracking-[0.18em] text-white/80 backdrop-blur-sm sm:flex">
          <span
            className="h-1 w-1"
            style={{ backgroundColor: project.accent }}
            aria-hidden="true"
          />
          {project.plate.kicker}
        </span>
      )}
    </div>
  );
}

function StatusChip({ project }: { project: WorkProject }) {
  const dot =
    project.status === "LIVE"
      ? "bg-lime"
      : project.status === "IN BUILD"
        ? "bg-amber-400"
        : "bg-muted-foreground";

  return (
    <span className="absolute left-4 top-4 z-10 flex items-center gap-2 border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] text-white backdrop-blur-sm">
      <span className={`h-1.5 w-1.5 ${dot}`} />
      {project.status}
    </span>
  );
}
