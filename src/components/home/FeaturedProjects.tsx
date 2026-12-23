import { useState } from "react";
import { projects, type Project } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { CtaLink } from "@/components/common/Button";
import { TypingGradient } from "@/components/common/TypingGradient";

export function FeaturedProjects({ showAll = false }: { showAll?: boolean }) {
  const [open, setOpen] = useState<Project | null>(null);
  const items = showAll ? projects : projects.slice(0, 4);

  return (
    <section id="projects" className="bg-[#F7F9FB] py-12 lg:py-12 lg:py-24">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center min-[1600px]:max-w-5xl">
          <h2>
            Ideas shaped into <TypingGradient text="products" />
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Sample concept projects showing how we combine product strategy, design systems, and modern engineering.
          </p>
          {!showAll && (
            <div className="mt-6 flex justify-center">
              <CtaLink to="/projects" variant="outline">View All Projects</CtaLink>
            </div>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-2 xl:grid-cols-4">
          {items.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpen={() => setOpen(project)}
            />
          ))}
        </div>

        <ProjectModal project={open} onClose={() => setOpen(null)} />
      </div>
    </section>
  );
}
