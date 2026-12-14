import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Project } from "@/data/projects";
import { CtaLink } from "@/components/common/Button";

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <Dialog open={!!project} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-lg rounded-2xl bg-white">
        {project && (
          <>
            {project.image && (
              <div className="overflow-hidden rounded-xl border border-border">
                <img src={project.image} alt={`${project.title} preview`} className="aspect-[16/10] w-full object-cover" />
              </div>
            )}
            <span className="block text-xs font-semibold uppercase tracking-widest text-primary">
              {project.category} · Sample concept
            </span>
            <DialogTitle className="text-3xl font-semibold">{project.title}</DialogTitle>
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
            <div className="pt-2">
              <CtaLink to="/contact">Start a similar project</CtaLink>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
