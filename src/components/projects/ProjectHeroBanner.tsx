import { ArrowRight, Workflow } from "lucide-react";
import { PageHero } from "@/components/common/PageHero";
import { TypingGradient } from "@/components/common/TypingGradient";

export function ProjectHeroBanner({
  onOpenWorkflow,
}: {
  onOpenWorkflow: () => void;
}) {
  return (
    <PageHero
      badge="Projects"
      title={
        <>
          How Ideas Become <TypingGradient text="Shipped" /> Systems.
        </>
      }
      text="Explore interactive website previews, inspect the technologies behind each build, and open our system architecture popup to trace how every project moves from concept to launch."
    >
      <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        {/* <button
          type="button"
          onClick={onOpenWorkflow}
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#070d16] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#389EC2] sm:w-auto"
        >
          <Workflow className="size-4 text-[#5BC9DF]" />
          Explore Project Workflow
        </button> */}

        <a
          href="#projects-explorer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-white px-6 py-3.5 text-sm font-semibold text-navy transition-colors hover:border-[#389EC2]/60 hover:text-[#389EC2] sm:w-auto"
        >
          Browse Previews <ArrowRight className="size-4" />
        </a>
      </div>
    </PageHero>
  );
}
