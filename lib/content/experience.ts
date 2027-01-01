import type { LogoSlug } from "@/lib/logos";

export type ExperienceRole = {
  title: string;
  type?: string;
  start: string;
  end: string;
  duration?: string;
  bullets: string[];
};

export type ExperienceEntry = {
  company: string;
  location: string;
  mode?: string;
  start: string;
  end: string;
  duration: string;
  logo?: LogoSlug;
  accent: string;
  roles: ExperienceRole[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "Inventors Community",
    location: "Ado Odo/Ota, Ogun State, Nigeria",
    mode: "Remote",
    start: "Jul 2025",
    end: "Present",
    duration: "1 yr 6 mos",
    accent: "#5eead4",
    roles: [
      {
        title: "Cloud & DevOps Lead",
        start: "Sep 2026",
        end: "Present",
        duration: "4 mos",
        bullets: [
          "Lead cloud and DevOps strategy for Inventors Community, owning infrastructure, CI/CD and deployment practices across the team's products.",
          "Architect automated delivery pipelines and cloud environments, and guide engineers on DevOps best practices.",
          "Partner with developers and designers to ship and operate community products reliably.",
        ],
      },
      {
        title: "DevOps Engineer",
        type: "Full-time",
        start: "Jul 2025",
        end: "Present",
        duration: "1 yr 6 mos",
        bullets: [
          "Build and maintain CI/CD pipelines, containerized applications with Docker and cloud infrastructure on AWS.",
          "Implement monitoring, logging and alerting to improve the reliability and visibility of deployed systems.",
          "Collaborate remotely with developers and designers to ship and operate web products.",
        ],
      },
    ],
  },
  {
    company: "AWS Student Builder Group, Bells University of Technology",
    location: "Lagos, Nigeria",
    mode: "Hybrid",
    start: "Jul 2026",
    end: "Present",
    duration: "6 mos",
    logo: "aws",
    accent: "#ff9900",
    roles: [
      {
        title: "Technical Lead",
        type: "Full-time",
        start: "Jul 2026",
        end: "Present",
        duration: "6 mos",
        bullets: [
          "Lead the technical direction of the AWS Student Builder Group at Bells University of Technology.",
          "Plan and deliver hands-on cloud and AWS sessions, workshops and projects for student builders.",
          "Mentor members, coordinate project teams and help organise community technical events.",
        ],
      },
    ],
  },
  {
    company: "Freelance / Remote Web Developer",
    location: "Remote",
    start: "2025",
    end: "Present",
    duration: "Remote",
    accent: "#60a5fa",
    roles: [
      {
        title: "Freelance Developer",
        type: "Remote",
        start: "2025",
        end: "Present",
        bullets: [
          "Delivered remote client projects, including the live Celebrate Naija event platform (celebrate-naija.com.ng).",
          "Built the platform with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Three.js, Framer Motion and Supabase.",
          "Shipped vendor registration, media accreditation, donor wall, live stream, gallery, shop, blog and admin tooling — plus an interactive 3D hero and a full visual redesign.",
        ],
      },
    ],
  },
];

export type Certification = {
  name: string;
  issuer: string;
  detail: string;
  logo?: LogoSlug;
  accent: string;
};

export const certifications: Certification[] = [
  {
    name: "Building RAGs & LLMs",
    issuer: "NVIDIA",
    detail:
      "Certificate of competence in retrieval-augmented generation pipelines and large language model application development.",
    logo: "nvidia",
    accent: "#76b900",
  },
];

export type Education = {
  school: string;
  degree: string;
  field: string;
  start: string;
  end: string;
  activities: string;
};

export const education: Education = {
  school: "Bells University of Technology",
  degree: "Bachelor of Technology (BTech)",
  field: "Information Technology",
  start: "Oct 2024",
  end: "Expected Oct 2029",
  activities:
    "Cloud & DevOps Lead, Inventors Community · Technical Lead, AWS Student Builder Group",
};

export type AboutStat = {
  value: string;
  label: string;
  icon: "experience" | "projects" | "tools";
};

export const aboutStats: AboutStat[] = [
  { value: "1.5+", label: "Years of Experience", icon: "experience" },
  { value: "5+", label: "Projects Shipped", icon: "projects" },
  { value: "20+", label: "Tools & Technologies", icon: "tools" },
];
