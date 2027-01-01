import type { LogoSlug } from "@/lib/logos";

export type SkillGroup = {
  title: string;
  accent: string;
  items: string[];
};

export const toolStrip: { slug: LogoSlug; name: string }[] = [
  { slug: "aws", name: "AWS" },
  { slug: "docker", name: "Docker" },
  { slug: "kubernetes", name: "Kubernetes" },
  { slug: "terraform", name: "Terraform" },
  { slug: "githubactions", name: "GitHub Actions" },
  { slug: "jenkins", name: "Jenkins" },
  { slug: "prometheus", name: "Prometheus" },
  { slug: "grafana", name: "Grafana" },
  { slug: "linux", name: "Linux" },
  { slug: "ansible", name: "Ansible" },
  { slug: "argo", name: "Argo CD" },
  { slug: "helm", name: "Helm" },
  { slug: "nginx", name: "NGINX" },
  { slug: "bash", name: "Bash" },
  { slug: "python", name: "Python" },
  { slug: "git", name: "Git" },
  { slug: "supabase", name: "Supabase" },
  { slug: "nextdotjs", name: "Next.js" },
  { slug: "react", name: "React" },
  { slug: "typescript", name: "TypeScript" },
];

export const primaryTools: { slug: LogoSlug; name: string }[] = [
  { slug: "aws", name: "AWS" },
  { slug: "docker", name: "Docker" },
  { slug: "kubernetes", name: "Kubernetes" },
  { slug: "terraform", name: "Terraform" },
  { slug: "githubactions", name: "GitHub Actions" },
  { slug: "prometheus", name: "Prometheus" },
  { slug: "grafana", name: "Grafana" },
  { slug: "linux", name: "Linux" },
];

export const secondaryTools = toolStrip.filter(
  (tool) => !primaryTools.some((primary) => primary.slug === tool.slug),
);

export const skillGroups: SkillGroup[] = [
  {
    title: "Cloud",
    accent: "#ff9900",
    items: ["AWS EC2", "S3", "IAM", "VPC", "CloudWatch", "Lambda"],
  },
  {
    title: "Containers & Orchestration",
    accent: "#60a5fa",
    items: ["Docker", "Docker Compose", "Kubernetes", "Helm", "kind"],
  },
  {
    title: "Infrastructure as Code",
    accent: "#a78bfa",
    items: ["Terraform", "Modules", "Remote State", "LocalStack", "Ansible"],
  },
  {
    title: "CI/CD",
    accent: "#5eead4",
    items: ["GitHub Actions", "Jenkins", "Trivy", "GHCR", "Git"],
  },
  {
    title: "Observability",
    accent: "#f472b6",
    items: ["Prometheus", "Grafana", "Alertmanager", "SLOs", "Logging"],
  },
  {
    title: "Systems & Scripting",
    accent: "#facc15",
    items: ["Linux", "Bash", "Python", "ShellCheck", "bats"],
  },
  {
    title: "Web Engineering",
    accent: "#38bdf8",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Three.js"],
  },
  {
    title: "AI Engineering",
    accent: "#84cc16",
    items: ["RAG Pipelines", "LLM Applications", "Prompt Design", "Vector Search"],
  },
];
