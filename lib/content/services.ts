export type Service = {
  title: string;
  description: string;
  accent: string;
  icon: "pipeline" | "cloud" | "containers" | "observability" | "terminal" | "ai";
  tags: string[];
};

export const services: Service[] = [
  {
    title: "CI/CD Automation",
    description:
      "Delivery pipelines that lint, test, build, scan and ship on every push — with quality and security gates that block bad releases.",
    accent: "#5eead4",
    icon: "pipeline",
    tags: ["GitHub Actions", "Jenkins", "Git"],
  },
  {
    title: "Cloud Infrastructure on AWS",
    description:
      "Networking, compute, storage, IAM and monitoring designed as code, so environments are reproducible and reviewed like software.",
    accent: "#ff9900",
    icon: "cloud",
    tags: ["AWS", "Terraform", "LocalStack"],
  },
  {
    title: "Containers & Kubernetes",
    description:
      "Small, secure images and repeatable Kubernetes deployments — from multi-stage Dockerfiles to Helm releases and rollout strategies.",
    accent: "#60a5fa",
    icon: "containers",
    tags: ["Docker", "Kubernetes", "Helm"],
  },
  {
    title: "Observability & Monitoring",
    description:
      "Metrics, dashboards and alerts that tell you what is broken before your users do — with SLO-minded thresholds and runbooks.",
    accent: "#f472b6",
    icon: "observability",
    tags: ["Prometheus", "Grafana", "Alerting"],
  },
  {
    title: "Linux & Scripting",
    description:
      "Automation for the everyday: backups, health checks, log triage and host reporting written in clean Bash and Python and covered by tests.",
    accent: "#a78bfa",
    icon: "terminal",
    tags: ["Linux", "Bash", "Python"],
  },
  {
    title: "AI & RAG Engineering",
    description:
      "Retrieval-augmented generation and LLM applications, NVIDIA certified — connecting your own data to models in useful, grounded ways.",
    accent: "#84cc16",
    icon: "ai",
    tags: ["RAG", "LLMs", "NVIDIA Certified"],
  },
];
