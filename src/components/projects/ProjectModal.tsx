import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, RotateCcw, Workflow } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Project } from "@/data/projects";
import { PROJECT_BLUEPRINTS } from "@/components/projects/project-workflows";
import { ProjectScreenshotSlideshow } from "@/components/projects/ProjectScreenshotSlideshow";
import { CtaLink } from "@/components/common/Button";

const HUE_GRADIENT: Record<Project["hue"], string> = {
  blue: "from-[#389EC2]/20 via-[#5BC9DF]/10 to-slate-100",
  cyan: "from-[#5BC9DF]/25 via-[#389EC2]/10 to-slate-100",
  orange: "from-[#F79C23]/20 via-[#5BC9DF]/10 to-slate-100",
  navy: "from-[#0f172a]/15 via-[#389EC2]/15 to-slate-100",
};

export function ProjectModal({
  project,
  onClose,
  onExploreWorkflow,
}: {
  project: Project | null;
  onClose: () => void;
  onExploreWorkflow?: (id: Project["id"]) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  const blueprint = project ? PROJECT_BLUEPRINTS[project.id] : undefined;
  const hasVideo = Boolean(blueprint?.videoSrc || blueprint?.videoWebmSrc);
  const gallery = project?.gallery;

  function handleReplay() {
    if (!videoRef.current) return;
    videoRef.current.currentTime = 0;
    void videoRef.current.play();
  }

  return (
    <Dialog open={!!project} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90dvh] w-[calc(100vw-1.5rem)] max-w-2xl overflow-y-auto rounded-2xl bg-white p-4 sm:p-6">
        {project && (
          <>
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-slate-100">
              {hasVideo ? (
                <>
                  <video
                    ref={videoRef}
                    poster={project.image}
                    preload="metadata"
                    controls
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="block h-full w-full object-cover"
                  >
                    {blueprint?.videoWebmSrc && (
                      <source src={blueprint.videoWebmSrc} type="video/webm" />
                    )}
                    {blueprint?.videoSrc && (
                      <source src={blueprint.videoSrc} type="video/mp4" />
                    )}
                  </video>
                  <button
                    type="button"
                    onClick={handleReplay}
                    aria-label="Replay walkthrough video"
                    className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-xs transition-colors hover:bg-black/90"
                  >
                    <RotateCcw className="size-3" />
                    Replay
                  </button>
                </>
              ) : gallery && gallery.length > 0 ? (
                <ProjectScreenshotSlideshow
                  title={project.title}
                  slides={gallery}
                />
              ) : project.image && !imgFailed ? (
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="block h-full w-full object-cover object-top"
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <div
                  className={`flex h-full w-full flex-col justify-between bg-gradient-to-br ${HUE_GRADIENT[project.hue]} p-5`}
                >
                  <span className="inline-flex w-fit items-center rounded-full border border-slate-300/70 bg-white/85 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#389EC2]">
                    {project.category}
                  </span>
                  <div>
                    <span className="block text-xl font-bold text-[#171717]">{project.title}</span>
                    <span className="mt-1 block text-xs text-[#667085]">
                      {project.tags.join(" · ")}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <span className="block text-xs font-semibold uppercase tracking-widest text-primary">
              {project.category} · Sample concept
            </span>
            <DialogTitle className="text-2xl font-semibold sm:text-3xl">{project.title}</DialogTitle>
            <DialogDescription className="text-base leading-relaxed">
              {project.description} This is an illustrative concept used to show our approach — real case studies will be added here.
            </DialogDescription>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span key={t} className="mobile-r10 rounded-full border border-border px-3 py-1 text-xs font-medium">
                  {t}
                </span>
              ))}
            </div>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <CtaLink to="/contact">Start a similar project</CtaLink>
              {blueprint?.liveUrl && (
                <a
                  href={blueprint.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-navy transition-colors hover:border-[#389EC2] hover:text-[#389EC2] sm:w-auto"
                >
                  Visit Live Site
                  <ArrowUpRight className="size-3.5" />
                </a>
              )}
              {onExploreWorkflow && (
                <button
                  type="button"
                  onClick={() => {
                    const id = project.id;
                    onClose();
                    onExploreWorkflow(id);
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-[#F8FAFC] px-4 py-3 text-xs font-semibold text-navy transition-colors hover:border-[#389EC2] hover:text-[#389EC2] sm:w-auto sm:py-2.5"
                >
                  <Workflow className="size-3.5 text-[#389EC2]" />
                  Explore Project Workflow
                </button>
              )}
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
