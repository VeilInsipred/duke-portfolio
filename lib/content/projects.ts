import type { LogoSlug } from "@/lib/logos";

export type ProjectPreview = "web" | "pipeline" | "terraform" | "observability" | "toolkit";

export type Project = {
  slug: string;
  title: string;
  short: string;
  category: string;
  year: string;
  status: string;
  featured: boolean;
  accent: string;
  summary: string;
  role: string;
  timeline: string;
  overview: string[];
  problem: string;
  approach: string[];
  highlights: { label: string; value: string }[];
  stack: { name: string; slug?: LogoSlug }[];
  repoName?: string;
  repo?: string;
  live?: string;
  preview: ProjectPreview;
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "celebrate-naija",
    title: "Celebrate Naija",
    short: "Event Platform · Web",
    category: "Event Platform · Web",
    year: "2026",
    status: "Live",
    featured: true,
    accent: "#1e9e7c",
    summary:
      "Official Nigerian Independence celebration platform with vendor registration, media accreditation, a donor wall, live stream and an interactive 3D hero.",
    role: "Freelance Developer — design & build",
    timeline: "2026 · Live at celebrate-naija.com.ng",
    overview: [
      "Celebrate Naija is the digital home for a national Independence celebration and Guinness World Record attempt at Eko Atlantic City, Lagos. The site needed to do more than look good: it had to take vendor and media registrations, collect donations, stream the show, run a shop and tell the story of the event.",
      "I designed and built the full Next.js application end-to-end — including the interactive 3D hero, a complete visual redesign and the event modules that ran alongside the campaign.",
    ],
    problem:
      "A live national event with multiple audiences — attendees, vendors, media, donors and partners — needed one fast, expressive platform that could handle registrations and content while the event was being promoted.",
    approach: [
      "Built the app on Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4 for a fast, typed and responsive foundation.",
      "Created an interactive 3D hero scene with Three.js and React Three Fiber, supported by Framer Motion transitions across the site.",
      "Shipped dedicated pages for vendor registration, media accreditation, donor wall, live stream, gallery, shop, blog, the Independence Show and the Guinness World Record attempt.",
      "Integrated Supabase for event data and added admin tooling for managing submissions.",
      "Added a central site config with switchable closed-forms notices so registrations could be paused cleanly as the event progressed.",
      "Explored three distinct design directions and shipped the botanical Canopy redesign with its own palette and lockup.",
    ],
    highlights: [
      { label: "Event modules", value: "8+" },
      { label: "Design directions", value: "3" },
      { label: "3D hero scene", value: "Three.js" },
      { label: "Status", value: "Live" },
    ],
    stack: [
      { name: "Next.js", slug: "nextdotjs" },
      { name: "React", slug: "react" },
      { name: "TypeScript", slug: "typescript" },
      { name: "Tailwind CSS", slug: "tailwindcss" },
      { name: "Three.js", slug: "threedotjs" },
      { name: "Supabase", slug: "supabase" },
    ],
    repoName: "celebrate-naija",
    repo: "https://github.com/VeilInsipred/celebrate-naija",
    live: "https://celebrate-naija.com.ng",
    preview: "web",
    note: "Client repository is currently private; the live site is public.",
  },
  {
    slug: "ci-cd-pipeline",
    title: "ShipGate CI/CD Pipeline",
    short: "CI/CD · GitHub Actions",
    category: "CI/CD · Docker · GitHub Actions",
    year: "2026",
    status: "Open Source",
    featured: true,
    accent: "#0f8f8a",
    summary:
      "A containerized TypeScript API with a security-gated GitHub Actions pipeline: lint, test, build, scan, push to GHCR and a deploy smoke test.",
    role: "Design & build",
    timeline: "2026 · Open source on GitHub",
    overview: [
      "ShipGate is a reference pipeline for teams that want delivery speed without shipping broken or vulnerable containers. It pairs a small TypeScript service with a GitHub Actions workflow that treats every stage as a gate.",
      "Every push runs the same journey a release would: static checks, tests, a multi-stage image build, a Trivy vulnerability scan, a push to GitHub Container Registry tagged with the commit SHA, and a deploy job that boots the published image and smoke-tests it.",
    ],
    problem:
      "Plenty of tutorials show a workflow that builds and pushes on push. Fewer show how to stop a release when tests fail, a vulnerable dependency slips in or the published image does not actually start.",
    approach: [
      "Wrote a TypeScript API with health, readiness and status endpoints, structured logging and graceful shutdown.",
      "Packaged it with a multi-stage Dockerfile that compiles in a builder stage and runs as a non-root user on a slim runtime image.",
      "Built a GitHub Actions workflow covering lint, type-check, tests, image build, Trivy scan, GHCR publish and a deploy smoke test.",
      "Gated the pipeline on test failures, high/critical image vulnerabilities and a failed post-publish health check.",
      "Tagged images with the commit SHA and pushed build summaries so every run is traceable back to a commit.",
    ],
    highlights: [
      { label: "Pipeline stages", value: "6" },
      { label: "Image user", value: "Non-root" },
      { label: "Image tags", value: "Commit SHA" },
      { label: "Deploy check", value: "Smoke test" },
    ],
    stack: [
      { name: "GitHub Actions", slug: "githubactions" },
      { name: "Docker", slug: "docker" },
      { name: "Trivy", slug: "trivy" },
      { name: "TypeScript", slug: "typescript" },
      { name: "Linux", slug: "linux" },
    ],
    repoName: "ci-cd-pipeline",
    repo: "https://github.com/VeilInsipred/ci-cd-pipeline",
    preview: "pipeline",
  },
  {
    slug: "terraform-aws-localstack",
    title: "Terraform on AWS",
    short: "IaC · AWS · LocalStack",
    category: "IaC · AWS · LocalStack",
    year: "2026",
    status: "Open Source",
    featured: true,
    accent: "#6d5be6",
    summary:
      "Reusable Terraform modules for VPC, EC2, S3, IAM and CloudWatch, tested end-to-end against LocalStack — zero AWS bill.",
    role: "Design & build",
    timeline: "2026 · Open source on GitHub",
    overview: [
      "This project treats AWS infrastructure like a product: composable Terraform modules, a root environment that wires them together, and a local LocalStack setup so every change can be planned and applied without touching a real cloud account.",
      "The same workflow runs in GitHub Actions — formatting, validation, linting and a real apply against LocalStack — so infrastructure changes are verified before anyone merges them.",
    ],
    problem:
      "Practising AWS infrastructure is expensive and risky if you learn against a live account. At the same time, Terraform that is only validate-checked can still fail the moment it meets an API.",
    approach: [
      "Created dedicated modules for networking (VPC, subnets, routes, internet gateway), compute (EC2 with user data and security groups), storage (S3 with versioning and encryption), IAM (instance role and least-privilege policy) and monitoring (CloudWatch log groups and alarms).",
      "Wired the modules together in a root environment with clear variables, locals and outputs for the key resource identifiers.",
      "Added a Docker Compose LocalStack setup and Makefile commands for init, plan, apply, outputs and destroy.",
      "Configured GitHub Actions to run terraform fmt, init, validate, tflint and a LocalStack apply/verify/destroy cycle on every push.",
      "Documented the production remote-state pattern alongside the local backend so the move to real AWS is a small, well-understood step.",
    ],
    highlights: [
      { label: "Terraform modules", value: "5" },
      { label: "CI verification", value: "LocalStack apply" },
      { label: "Cloud spend", value: "$0" },
      { label: "Workflow", value: "Make targets" },
    ],
    stack: [
      { name: "Terraform", slug: "terraform" },
      { name: "AWS", slug: "aws" },
      { name: "LocalStack", slug: "docker" },
      { name: "GitHub Actions", slug: "githubactions" },
      { name: "Docker", slug: "docker" },
    ],
    repoName: "terraform-aws-localstack",
    repo: "https://github.com/VeilInsipred/terraform-aws-localstack",
    preview: "terraform",
  },
  {
    slug: "k8s-observability-lab",
    title: "Kubernetes Observability Lab",
    short: "Kubernetes · Observability",
    category: "Kubernetes · Prometheus · Grafana",
    year: "2026",
    status: "Open Source",
    featured: false,
    accent: "#c93b7d",
    summary:
      "A kind cluster running a demo app with the kube-prometheus-stack: provisioned Grafana dashboards, Prometheus alert rules and one-command bring-up.",
    role: "Design & build",
    timeline: "2026 · Open source on GitHub",
    overview: [
      "The Kubernetes Observability Lab is a hands-on environment for learning and demonstrating how metrics, dashboards and alerts fit together on Kubernetes — without a managed cluster bill.",
      "A single make target creates a kind cluster, installs kube-prometheus-stack with Helm, deploys a demo API and loads a custom ServiceMonitor, alert rules and a provisioned Grafana dashboard.",
    ],
    problem:
      "A vanilla Prometheus install gives you a time-series database, not observability. Teams still need to know what to measure, what to alert on and how to make dashboards reproducible across environments.",
    approach: [
      "Defined a reproducible kind cluster and Makefile workflow to create, seed and tear down the lab.",
      "Installed kube-prometheus-stack (Prometheus, Grafana, Alertmanager and node/exporter exporters) with a tuned Helm values file.",
      "Instrumented the demo API with a metrics endpoint and a ServiceMonitor so Prometheus scrapes it automatically.",
      "Wrote PrometheusRule alerts for high error rate, p95 latency, pod restarts and unreachable targets.",
      "Provisioned a Grafana dashboard as a ConfigMap — red-rate, error-rate, latency, CPU and memory panels — so dashboards travel with the repo.",
    ],
    highlights: [
      { label: "Bring-up", value: "One command" },
      { label: "Alert rules", value: "4" },
      { label: "Dashboard", value: "As code" },
      { label: "Stack", value: "kube-prometheus" },
    ],
    stack: [
      { name: "Kubernetes", slug: "kubernetes" },
      { name: "Prometheus", slug: "prometheus" },
      { name: "Grafana", slug: "grafana" },
      { name: "Helm", slug: "helm" },
      { name: "Docker", slug: "docker" },
    ],
    repoName: "k8s-observability-lab",
    repo: "https://github.com/VeilInsipred/k8s-observability-lab",
    preview: "observability",
  },
  {
    slug: "linux-ops-toolkit",
    title: "Linux Ops Toolkit",
    short: "Linux · Automation",
    category: "Linux · Bash · Python",
    year: "2026",
    status: "Open Source",
    featured: false,
    accent: "#b9781a",
    summary:
      "Practical CLI scripts that automate everyday sysadmin chores — backup rotation, disk and service health checks and a host report — with a full test suite.",
    role: "Design & build",
    timeline: "2026 · Open source on GitHub",
    overview: [
      "The Linux Ops Toolkit is a small collection of production-minded scripts for the jobs that show up in every on-call rotation: keeping backups tidy, catching full disks early, checking services and producing a quick host report.",
      "Each script is strict-mode Bash or standard-library Python with --help output, safe dry-run defaults where relevant, and automated tests wired into CI.",
    ],
    problem:
      "Ad-hoc shell one-liners are hard to trust, hard to hand over and usually untested. Operational scripts deserve the same care as application code.",
    approach: [
      "Wrote backup-rotate.sh to archive directories and keep a rolling retention window, with dry-run and configurable paths.",
      "Wrote disk-check.sh and service-health.sh with threshold-based exit codes suitable for cron or monitoring hooks.",
      "Built sysreport.py using only the Python standard library to collect host, CPU, memory, disk and uptime data as a table or JSON.",
      "Added bats tests for the Bash tools and a pytest/unittest suite for Python, with isolated temp directories.",
      "Wired ShellCheck, test runs and a smoke test into GitHub Actions.",
    ],
    highlights: [
      { label: "CLI tools", value: "4" },
      { label: "Test suites", value: "bats + pytest" },
      { label: "Lint", value: "ShellCheck" },
      { label: "Dependencies", value: "Stdlib only" },
    ],
    stack: [
      { name: "Linux", slug: "linux" },
      { name: "Bash", slug: "bash" },
      { name: "Python", slug: "python" },
      { name: "GitHub Actions", slug: "githubactions" },
      { name: "Git", slug: "git" },
    ],
    repoName: "linux-ops-toolkit",
    repo: "https://github.com/VeilInsipred/linux-ops-toolkit",
    preview: "toolkit",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
