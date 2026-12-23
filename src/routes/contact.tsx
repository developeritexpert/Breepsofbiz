import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/contact/ContactPage";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Breep Sofbiz" },
      {
        name: "description",
        content:
          "Have questions about our IT courses, training programs, or internships? Contact Breep Sofbiz at info@breepsofbiz.com or +91 76588 77402.",
      },
      { property: "og:title", content: "Contact — Breep Sofbiz" },
      {
        property: "og:description",
        content:
          "Have questions about our IT courses, training programs, or internships? Contact Breep Sofbiz at info@breepsofbiz.com or +91 76588 77402.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <ContactPage />;
}
