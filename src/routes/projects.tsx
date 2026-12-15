import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { FinalCTA } from "@/components/common/FinalCTA";
import { ProjectHeroBanner } from "@/components/projects/ProjectHeroBanner";
import { ProjectsShowcase } from "@/components/projects/ProjectsShowcase";
import { ProjectPageTechStack } from "@/components/projects/ProjectPageTechStack";
import { ProjectWorkflowModal } from "@/components/projects/ProjectWorkflowModal";
import { projects, type Project } from "@/data/projects";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Breep Sofbiz" },
      { name: "description", content: "Explore how Breep Sofbiz takes digital concepts from discovery and architecture to live production." },
      { property: "og:title", content: "Projects — Breep Sofbiz" },
      { property: "og:description", content: "Explore how Breep Sofbiz takes digital concepts from discovery and architecture to live production." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const ref = useReveal<HTMLDivElement>();
  const [workflowOpen, setWorkflowOpen] = useState(false);
  const [workflowProjectId, setWorkflowProjectId] = useState<Project["id"]>(
    projects[0]?.id ?? "nova-commerce",
  );

  function handleInspectWorkflow(id: Project["id"]) {
    setWorkflowProjectId(id);
    setWorkflowOpen(true);
  }

  return (
    <div ref={ref} className="overflow-x-hidden">
      <ProjectHeroBanner onOpenWorkflow={() => setWorkflowOpen(true)} />
      <ProjectsShowcase onInspectWorkflow={handleInspectWorkflow} />
      <ProjectPageTechStack />
      <FinalCTA />

      <ProjectWorkflowModal
        open={workflowOpen}
        projectId={workflowProjectId}
        onClose={() => setWorkflowOpen(false)}
      />
    </div>
  );
}
