import { useRef, useState } from "react";
import { Film, Maximize2, Pause, Play, RotateCcw } from "lucide-react";
import type { Project } from "@/data/projects";
import type { ProjectBlueprint } from "@/components/projects/project-workflows";
import { ProjectScreenshotSlideshow } from "@/components/projects/ProjectScreenshotSlideshow";
import { cn } from "@/lib/utils";

const HUE_SURFACE: Record<Project["hue"], string> = {
  blue: "from-[#389EC2]/15 via-[#5BC9DF]/8 to-slate-50",
  cyan: "from-[#5BC9DF]/20 via-[#389EC2]/8 to-slate-50",
  orange: "from-[#F79C23]/15 via-[#5BC9DF]/8 to-slate-50",
  navy: "from-[#0f172a]/10 via-[#389EC2]/12 to-slate-50",
};

export function ProjectBrowserPreview({
  project,
  blueprint,
  indexNum,
  onExpand,
}: {
  project: Project;
  blueprint: ProjectBlueprint;
  indexNum: string;
  onExpand: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasVideo = Boolean(blueprint.videoSrc || blueprint.videoWebmSrc);
  const [playing, setPlaying] = useState(hasVideo);

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  function handleReplay() {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    void video.play();
    setPlaying(true);
  }

  return (
    <div className="group relative overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-[0_18px_48px_-28px_rgba(15,23,42,0.18)] transition-shadow duration-300 hover:shadow-[0_24px_56px_-24px_rgba(56,158,194,0.22)]">
      {/* Modern Browser Frame Top Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 bg-[#F8FAFC] px-3 py-2 sm:px-3.5 sm:py-2.5">
        <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-slate-300" />
          <span className="size-2.5 rounded-full bg-slate-300" />
          <span className="size-2.5 rounded-full bg-slate-300" />
        </div>

        <div className="min-w-0 flex-1 truncate rounded-md border border-slate-200/80 bg-white px-2.5 py-1 text-center font-mono text-[10px] text-muted-foreground sm:py-0.5 sm:text-[10.5px]">
          {blueprint.previewDomain}
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {hasVideo && (
            <>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? `Pause ${project.title} walkthrough` : `Play ${project.title} walkthrough`}
                title={playing ? "Pause walkthrough" : "Play walkthrough"}
                className="grid size-8 place-items-center rounded-md border border-slate-200/80 bg-white text-navy transition-colors hover:border-[#389EC2]/50 hover:text-[#389EC2] sm:size-7"
              >
                {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
              </button>

              <button
                type="button"
                onClick={handleReplay}
                aria-label={`Replay ${project.title} walkthrough`}
                title="Replay walkthrough"
                className="grid size-8 place-items-center rounded-md border border-slate-200/80 bg-white text-navy transition-colors hover:border-[#389EC2]/50 hover:text-[#389EC2] sm:size-7"
              >
                <RotateCcw className="size-3.5" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onExpand}
            aria-label={`Watch larger view of ${project.title}`}
            title="Watch larger view"
            className="grid size-8 place-items-center rounded-md border border-slate-200/80 bg-white text-navy transition-colors hover:border-[#389EC2]/50 hover:text-[#389EC2] sm:size-7"
          >
            <Maximize2 className="size-3.5" />
          </button>
        </div>
      </div>

      {/* Browser Viewport Area (click to open larger project preview) */}
      <div
        role="button"
        tabIndex={0}
        onClick={onExpand}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onExpand();
          }
        }}
        aria-label={`Open ${project.title} preview`}
        className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#389EC2]"
      >
        {hasVideo ? (
          <video
            ref={videoRef}
            poster={project.image}
            preload="metadata"
            muted
            autoPlay
            loop
            playsInline
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="block h-full w-full object-cover transition-opacity duration-300"
          >
            {blueprint.videoWebmSrc && (
              <source src={blueprint.videoWebmSrc} type="video/webm" />
            )}
            {blueprint.videoSrc && (
              <source src={blueprint.videoSrc} type="video/mp4" />
            )}
          </video>
        ) : project.gallery && project.gallery.length > 0 ? (
          <ProjectScreenshotSlideshow
            title={project.title}
            slides={project.gallery}
          />
        ) : project.image ? (
          <>
            <img
              src={project.image}
              alt={`${project.title} static concept preview`}
              className="block h-full w-full object-cover"
              loading="lazy"
            />
            {/* <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-medium text-navy shadow-xs">
              <Film className="size-3 text-[#389EC2]" aria-hidden="true" />
              Walkthrough recording pending
            </span> */}
          </>
        ) : (
          <div
            className={cn(
              "flex h-full w-full flex-col justify-between bg-gradient-to-br p-5 sm:p-6",
              HUE_SURFACE[project.hue],
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#389EC2]">
                {indexNum} · {project.category}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                <Film className="size-3 text-[#389EC2]" aria-hidden="true" />
                Recording pending
              </span>
            </div>

            <div className="my-auto space-y-2 rounded-lg border border-slate-200/80 bg-white/90 p-4 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-base font-bold text-navy sm:text-lg">{project.title}</span>
                <span className="size-2 rounded-full bg-[#F79C23]" />
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {blueprint.objective}
              </p>
            </div>

            <div className="font-mono text-[10px] text-muted-foreground">
              Supply MP4/WebM recording at <span className="text-navy">/public/videos/projects/{project.id}.mp4</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
