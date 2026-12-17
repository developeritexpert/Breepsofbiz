import { createFileRoute } from "@tanstack/react-router";
import { LegalPageLayout, type LegalSection } from "@/components/legal/LegalPageLayout";

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: "introduction",
    heading: "Introduction",
    paragraphs: [
      "Welcome to Breep Sofbiz Private Limited (\"Breep Sofbiz\", \"we\", \"our\", or \"us\"). These Terms & Conditions govern your access to and use of our website at https://breepsofbiz.vercel.app/, as well as any course information, curriculum outlines, learning resources, or enquiry services made available through it.",
      "Please read these terms carefully before using our website or enrolling in any program.",
    ],
  },
  {
    id: "acceptance-of-terms",
    heading: "Acceptance of Terms",
    paragraphs: [
      "By accessing, browsing, or submitting an enquiry through this website, you agree to be bound by these Terms & Conditions and our Privacy Policy. If you do not agree with any part of these terms, please discontinue use of the website.",
    ],
  },
  {
    id: "about-breep-sofbiz",
    heading: "About Breep Sofbiz",
    paragraphs: [
      "Breep Sofbiz Private Limited is an IT training and technology education provider offering structured courses, practical training cohorts, internship opportunities, and career-oriented digital learning experiences across web development, AI, data analytics, design, and digital marketing.",
    ],
  },
  {
    id: "eligibility",
    heading: "Eligibility",
    paragraphs: [
      "Our website and training programs are intended for individuals who are legally capable of entering into binding agreements under applicable law, or minors participating with the consent and supervision of a parent or legal guardian. By submitting an enquiry or enrolling, you represent that the information you provide is accurate.",
    ],
  },
  {
    id: "user-accounts-and-registration",
    heading: "User Accounts and Registration",
    paragraphs: [
      "This public website currently allows visitors to browse course details and submit enquiries without creating an online account. If learner portal accounts or batch registrations are provided separately during admission, you are responsible for maintaining the confidentiality of any assigned credentials and for all activity under your registration.",
    ],
  },
  {
    id: "courses-and-learning-materials",
    heading: "Courses and Learning Materials",
    paragraphs: [
      "Course descriptions, curriculum topics, batch formats (online, offline, or hybrid), and durations published on this website are provided for informational purposes. We strive to keep curriculum content current with industry practices and reserve the right to update modules, schedules, or instructors as needed to maintain educational quality.",
      "Enrollment in any course or internship program does not guarantee specific employment outcomes or placement results, as career progression depends on individual effort, skill mastery, and external market conditions.",
    ],
  },
  {
    id: "payments-pricing-and-refund-policy",
    heading: "Payments, Pricing and Refund Policy",
    paragraphs: [
      "This website does not process automated online payments directly. Applicable course fees, installment options, payment methods, and any batch-specific cancellation or refund terms are communicated clearly in writing prior to enrollment.",
      "Prospective learners are encouraged to confirm all fee structures and refund conditions with our admissions team before completing registration.",
    ],
  },
  {
    id: "intellectual-property-rights",
    heading: "Intellectual Property Rights",
    paragraphs: [
      "All content published on this website—including text, curriculum outlines, visual designs, graphics, logos, code examples, and training materials—is the property of Breep Sofbiz Private Limited or its licensors and is protected by applicable intellectual property laws.",
      "You may view and use materials provided to you strictly for your personal, non-commercial learning. You may not reproduce, redistribute, resell, record for public distribution, or commercially exploit our course materials without prior written permission.",
    ],
  },
  {
    id: "permitted-and-prohibited-use",
    heading: "Permitted and Prohibited Use",
    paragraphs: [
      "You may use this website solely for lawful purposes, such as exploring our courses, reviewing curriculum details, and contacting our team. You agree not to:",
    ],
    bullets: [
      "Attempt to gain unauthorized access to any part of the website, server, or connected systems.",
      "Use automated scraping, bots, or excessive requests that disrupt website availability.",
      "Submit false, misleading, spam, or unlawful content through enquiry forms or chat.",
      "Misrepresent your identity or affiliation when communicating with Breep Sofbiz.",
    ],
  },
  {
    id: "user-responsibilities",
    heading: "User Responsibilities",
    paragraphs: [
      "Learners and visitors are expected to provide truthful contact details when requesting course guidance, respect instructors and fellow participants during training cohorts, and comply with any code-of-conduct or academic integrity guidelines shared during a program.",
    ],
  },
  {
    id: "third-party-links-and-services",
    heading: "Third-Party Links and Services",
    paragraphs: [
      "Our website may contain links to third-party websites or external platforms (such as social media channels). These links are provided for convenience only. Breep Sofbiz does not endorse or control third-party sites and is not responsible for their content, availability, or policies.",
    ],
  },
  {
    id: "disclaimer-of-warranties",
    heading: "Disclaimer of Warranties",
    paragraphs: [
      "This website and its informational content are provided on an \"as is\" and \"as available\" basis without warranties of any kind, whether express or implied. While we aim to keep all course and website details accurate and accessible, we do not warrant that the website will be uninterrupted, error-free, or completely free of technical issues.",
    ],
  },
  {
    id: "limitation-of-liability",
    heading: "Limitation of Liability",
    paragraphs: [
      "To the maximum extent permitted by applicable law, Breep Sofbiz Private Limited and its team members shall not be liable for any indirect, incidental, consequential, or special damages arising out of or related to your use of, or inability to use, this website or its informational content.",
    ],
  },
  {
    id: "modifications-to-services-and-terms",
    heading: "Modifications to Services and Terms",
    paragraphs: [
      "We may revise these Terms & Conditions or update website features and course offerings at any time without prior individual notice. Updated terms take effect when posted on this page with an updated \"Last updated\" date. Continued use of the website after changes are posted constitutes acceptance of the revised terms.",
    ],
  },
  {
    id: "suspension-and-termination",
    heading: "Suspension and Termination",
    paragraphs: [
      "We reserve the right to restrict, suspend, or terminate access to our website or training programs if a user violates these Terms & Conditions, engages in disruptive or unlawful conduct, or compromises the safety of our learning community.",
    ],
  },
  {
    id: "governing-law-and-jurisdiction",
    heading: "Governing Law and Jurisdiction",
    paragraphs: [
      "These Terms & Conditions shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or relating to these terms or your use of this website shall be subject to the competent courts in Sahibzada Ajit Singh Nagar (Mohali), Punjab, India, unless otherwise required by applicable law.",
    ],
  },
  {
    id: "contact-information",
    heading: "Contact Information",
    paragraphs: [
      "If you have any questions about these Terms & Conditions or our training programs, please contact us:",
    ],
    bullets: [
      "Organization: Breep Sofbiz Private Limited",
      "Email: info@breepsofbiz.com",
      "Phone: +91 76588 77402 / +91 99159 41692",
      "Address: Second floor, D-186, Phase 8B, Industrial Area, Sector 74, Sahibzada Ajit Singh Nagar, Punjab 160055",
    ],
  },
];

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Breep Sofbiz" },
      {
        name: "description",
        content:
          "Read the Terms & Conditions for using the Breep Sofbiz Private Limited website and exploring our IT courses and training programs.",
      },
      { property: "og:title", content: "Terms & Conditions — Breep Sofbiz" },
      {
        property: "og:description",
        content:
          "Read the Terms & Conditions for using the Breep Sofbiz Private Limited website and exploring our IT courses and training programs.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsAndConditionsPage,
});

function TermsAndConditionsPage() {
  return (
    <LegalPageLayout
      badge="Legal"
      title="Terms & Conditions"
      summary="The terms governing access to the Breep Sofbiz Private Limited website, course information, and learning resources."
      lastUpdated="December 17, 2026"
      sections={TERMS_SECTIONS}
    />
  );
}
