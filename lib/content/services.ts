export type ServiceTone = "peach" | "lilac" | "blue" | "teal";

export type Service = {
  title: string;
  description: string;
  tone: ServiceTone;
  icon: "pipeline" | "cloud" | "containers" | "observability";
  tags: string[];
};

export const services: Service[] = [
  {
    title: "CI/CD Automation",
    description:
      "Pipelines that lint, test, build, scan and ship on every push — with quality and security gates that stop bad releases.",
    tone: "peach",
    icon: "pipeline",
    tags: ["GitHub Actions", "Jenkins", "Git", "Trivy"],
  },
  {
    title: "Cloud & Infrastructure as Code",
    description:
      "AWS architecture, networking and Linux automation codified in Terraform, so every environment is reproducible and reviewed like software.",
    tone: "lilac",
    icon: "cloud",
    tags: ["AWS", "Terraform", "Linux", "Bash", "Python"],
  },
  {
    title: "Containers & Kubernetes",
    description:
      "Small, secure Docker images and repeatable Kubernetes rollouts — from multi-stage builds to Helm releases and rollout strategies.",
    tone: "blue",
    icon: "containers",
    tags: ["Docker", "Kubernetes", "Helm", "kind"],
  },
  {
    title: "Observability & AI",
    description:
      "Prometheus metrics, Grafana dashboards and alerts that surface issues before users do — plus NVIDIA-certified RAG and LLM engineering.",
    tone: "teal",
    icon: "observability",
    tags: ["Prometheus", "Grafana", "Alerting", "RAG", "LLMs"],
  },
];
