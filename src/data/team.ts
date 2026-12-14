export type TeamMember = {
  id: string;
  name: string;
  role: string;
  department: "Engineering" | "Design" | "AI & Data" | "Marketing" | "Academy";
  bio: string;
  image: string;
  tone: "blue" | "orange";
};

/** Dummy team member profiles used until actual team portraits and bios are provided. */
export const teamMembers: TeamMember[] = [
  {
    id: "aarav-mehta",
    name: "Aarav Mehta",
    role: "Engineering Lead",
    department: "Engineering",
    bio: "Leads React, Next.js, and TypeScript builds while mentoring full-stack studio cohorts.",
    image: "/images/team/member-1.jpg",
    tone: "blue",
  },
  {
    id: "riya-sharma",
    name: "Riya Sharma",
    role: "Principal UI/UX Designer",
    department: "Design",
    bio: "Shapes Figma design systems, brand identities, and conversion-focused product interfaces.",
    image: "/images/team/member-2.jpg",
    tone: "orange",
  },
  {
    id: "kabir-verma",
    name: "Kabir Verma",
    role: "Backend & Cloud Architect",
    department: "Engineering",
    bio: "Architects Node.js, PHP, Laravel APIs, and scalable cloud deployment workflows.",
    image: "/images/team/member-3.jpg",
    tone: "blue",
  },
  {
    id: "neha-kapoor",
    name: "Neha Kapoor",
    role: "AI & ML Specialist",
    department: "AI & Data",
    bio: "Builds applied Python, LLM automation, and data pipelines for studio clients and learners.",
    image: "/images/team/member-4.jpg",
    tone: "orange",
  },
  {
    id: "vikram-nair",
    name: "Vikram Nair",
    role: "Growth & SEO Strategist",
    department: "Marketing",
    bio: "Drives measurable search visibility, analytics tracking, and performance marketing campaigns.",
    image: "/images/team/member-5.jpg",
    tone: "blue",
  },
  {
    id: "ananya-gill",
    name: "Ananya Gill",
    role: "Academy & Mobile Mentor",
    department: "Academy",
    bio: "Guides React Native builds and capstone portfolio reviews across our 11 career tracks.",
    image: "/images/team/member-6.jpg",
    tone: "orange",
  },
];
