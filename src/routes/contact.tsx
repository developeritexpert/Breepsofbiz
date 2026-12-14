import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { PageHero } from "@/components/common/PageHero";
import { HomeContact } from "@/components/home/HomeContact";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — Breep Sofbiz" }, { name: "description", content: "Tell us about your project or course enquiry — email info@breepsofbiz.com." }, { property: "og:title", content: "Contact — Breep Sofbiz" }, { property: "og:description", content: "Tell us about your project or course enquiry — email info@breepsofbiz.com." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Page,
});

function Page() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="bg-white">
      <PageHero badge="Contact" title="Contact" text="Tell us about your project or course inquiry — email info@breepsofbiz.com." />
      <HomeContact />
    </div>
  );
}
