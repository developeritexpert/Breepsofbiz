import { createFileRoute } from "@tanstack/react-router";
import { LegalPageLayout, type LegalSection } from "@/components/legal/LegalPageLayout";

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: "introduction",
    heading: "Introduction",
    paragraphs: [
      "Breep Sofbiz Private Limited (\"Breep Sofbiz\", \"we\", \"our\", or \"us\") operates the website https://breepsofbiz.vercel.app/ to share information about our educational courses, training programs, internships, and digital learning experiences.",
      "This Privacy Policy explains how we handle information when you visit our website, explore our course offerings, or contact our team with enquiries. By using this website, you acknowledge the practices described in this policy.",
    ],
  },
  {
    id: "information-we-collect",
    heading: "Information We Collect",
    paragraphs: [
      "We only collect or receive information that is relevant to responding to your enquiries, providing course and training guidance, and operating this website reliably.",
    ],
    bullets: [
      "Information you voluntarily provide when submitting a course, internship, or general enquiry.",
      "Basic technical and request data automatically processed by web browsers and hosting infrastructure when you load pages.",
    ],
  },
  {
    id: "personal-information-provided-by-users",
    heading: "Personal Information Provided by Users",
    paragraphs: [
      "When you choose to contact us through our website forms, email, or telephone, you may provide personal details such as your full name, email address, phone number, current background (for example, student, fresher, or working professional), preferred course track, preferred learning mode, and your message.",
      "Providing this information is voluntary. On our enquiry forms, details you enter are used to prepare and send your enquiry to our team so we can respond accurately.",
    ],
  },
  {
    id: "automatically-collected-information",
    heading: "Automatically Collected Information",
    paragraphs: [
      "When you access any website on the internet, standard technical information—such as your IP address, browser type, device type, operating system, referring URL, and requested pages—may be processed in server or hosting logs by our infrastructure provider for security, diagnostics, and reliable delivery.",
    ],
  },
  {
    id: "how-we-use-your-information",
    heading: "How We Use Your Information",
    paragraphs: [
      "We use the information you share with us for straightforward, legitimate purposes related to our educational and training services:",
    ],
    bullets: [
      "To respond to your questions about courses, batch schedules, learning modes, and internship opportunities.",
      "To guide prospective learners toward suitable programs based on their stated interests and goals.",
      "To communicate with you via email or phone when you request follow-up.",
      "To maintain the security, performance, and availability of our website.",
    ],
  },
  {
    id: "cookies-and-tracking-technologies",
    heading: "Cookies and Tracking Technologies",
    paragraphs: [
      "Our website currently does not run invasive advertising trackers. Essential browser storage or technical cookies may be used only where required for core website functionality, navigation state, or hosting security.",
      "If we introduce optional analytics or additional cookies in the future, we will update this Privacy Policy accordingly and provide appropriate notice.",
    ],
  },
  {
    id: "third-party-services-and-integrations",
    heading: "Third-Party Services and Integrations",
    paragraphs: [
      "Our website may rely on standard infrastructure and asset providers—such as web hosting and Google Fonts for typography—to deliver pages and visual assets to your browser. When your browser requests fonts or hosted assets, your IP address and standard browser headers may be transmitted to those providers under their respective privacy policies.",
      "If you choose to contact us through external communication channels (such as your email client or social media platforms), your interactions on those platforms are governed by the terms and privacy policies of those respective services.",
    ],
  },
  {
    id: "data-sharing-and-disclosure",
    heading: "Data Sharing and Disclosure",
    paragraphs: [
      "We do not sell, rent, or trade your personal information to third parties. We may share or disclose information only when necessary:",
    ],
    bullets: [
      "With authorized team members at Breep Sofbiz who handle admissions, course guidance, or learner support.",
      "With trusted hosting or technical service providers strictly to operate and secure the website.",
      "When required to comply with applicable law, regulation, legal process, or enforceable governmental request.",
    ],
  },
  {
    id: "data-storage-and-security",
    heading: "Data Storage and Security",
    paragraphs: [
      "We take reasonable administrative and technical care to protect the information you share with us against unauthorized access, loss, or misuse. However, no method of electronic transmission or storage over the internet is completely immune from risk, and we cannot guarantee absolute security.",
    ],
  },
  {
    id: "data-retention",
    heading: "Data Retention",
    paragraphs: [
      "We retain enquiry and communication records only for as long as reasonably necessary to respond to your request, provide ongoing course or admissions support, or meet legal and administrative obligations. When information is no longer needed, we take steps to delete or anonymize it.",
    ],
  },
  {
    id: "user-rights-and-choices",
    heading: "User Rights and Choices",
    paragraphs: [
      "Depending on applicable law, you may have the right to request access to the personal information you have shared with us, request corrections to inaccurate details, or ask us to delete your enquiry records.",
      "You can also control or disable cookies through your browser settings at any time. To make a privacy-related request, please contact us using the details in the Contact Information section below.",
    ],
  },
  {
    id: "childrens-privacy",
    heading: "Children's Privacy",
    paragraphs: [
      "Our website and training programs are intended for prospective learners, students, graduates, and working professionals. We do not knowingly collect personal information from children under the age of 13 (or the applicable age of digital consent in your jurisdiction) without appropriate parental or guardian involvement. If you believe a child has provided personal information to us, please contact us so we can remove it.",
    ],
  },
  {
    id: "external-links",
    heading: "External Links",
    paragraphs: [
      "Our website includes links to external websites, such as our social media profiles (Facebook, Instagram, and LinkedIn) or third-party references. We are not responsible for the content, security, or privacy practices of external sites, and we encourage you to review their privacy policies before sharing any personal information.",
    ],
  },
  {
    id: "changes-to-this-privacy-policy",
    heading: "Changes to This Privacy Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time to reflect changes in our website, courses, or legal requirements. Any updates will be posted on this page with a revised \"Last updated\" date at the top.",
    ],
  },
  {
    id: "contact-information",
    heading: "Contact Information",
    paragraphs: [
      "If you have any questions, concerns, or requests regarding this Privacy Policy or how we handle your information, please reach out to us:",
    ],
    bullets: [
      "Organization: Breep Sofbiz Private Limited",
      "Email: info@breepsofbiz.com",
      "Phone: +91 76588 77402 / +91 99159 41692",
      "Address: Second floor, D-186, Phase 8B, Industrial Area, Sector 74, Sahibzada Ajit Singh Nagar, Punjab 160055",
    ],
  },
];

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Breep Sofbiz" },
      {
        name: "description",
        content:
          "Read the Privacy Policy for Breep Sofbiz Private Limited covering how learner enquiries and website information are handled.",
      },
      { property: "og:title", content: "Privacy Policy — Breep Sofbiz" },
      {
        property: "og:description",
        content:
          "Read the Privacy Policy for Breep Sofbiz Private Limited covering how learner enquiries and website information are handled.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      badge="Legal"
      title="Privacy Policy"
      summary="How Breep Sofbiz Private Limited handles information shared through our website, course enquiries, and learning resources."
      lastUpdated="December 17, 2026"
      sections={PRIVACY_SECTIONS}
    />
  );
}
