export type PostMeta = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  tags: string[];
  accent: string;
  featured?: boolean;
};

export const posts: PostMeta[] = [
  {
    slug: "building-a-ci-cd-pipeline-that-gates-on-security",
    title: "Building a CI/CD pipeline that gates on security",
    excerpt:
      "How ShipGate turns GitHub Actions into a set of gates — lint, test, build, Trivy scan, registry push and a deploy smoke test — so vulnerable images never leave the pipeline.",
    date: "2026-12-18",
    readingTime: "7 min read",
    tags: ["CI/CD", "GitHub Actions", "Docker", "Security"],
    accent: "#5eead4",
    featured: true,
  },
  {
    slug: "terraform-on-localstack-without-an-aws-bill",
    title: "Terraform on LocalStack without an AWS bill",
    excerpt:
      "A practical setup for planning and applying real Terraform modules against LocalStack — VPC, EC2, S3, IAM and CloudWatch — and running the same check in CI.",
    date: "2026-12-10",
    readingTime: "8 min read",
    tags: ["Terraform", "AWS", "LocalStack", "IaC"],
    accent: "#a78bfa",
    featured: true,
  },
  {
    slug: "monitoring-kind-with-prometheus-and-grafana",
    title: "Monitoring a kind cluster with Prometheus and Grafana",
    excerpt:
      "What to measure, what to alert on and how to ship dashboards as code — a walk through the Kubernetes Observability Lab from kind create to a provisioned Grafana dashboard.",
    date: "2026-12-04",
    readingTime: "9 min read",
    tags: ["Kubernetes", "Prometheus", "Grafana", "Observability"],
    accent: "#f472b6",
    featured: true,
  },
  {
    slug: "lessons-from-building-celebrate-naija",
    title: "Lessons from building Celebrate Naija",
    excerpt:
      "Notes from designing and shipping a live event platform with Next.js 16, React Three Fiber and Supabase — 3D hero scenes, event modules and switchable forms.",
    date: "2026-11-22",
    readingTime: "6 min read",
    tags: ["Next.js", "Three.js", "Supabase", "Case Study"],
    accent: "#34d399",
  },
  {
    slug: "linux-ops-scripts-people-can-trust",
    title: "Linux ops scripts people can trust",
    excerpt:
      "Strict mode, dry runs, clear exit codes and tests with bats — the habits that turn quick shell one-liners into tools your team can rely on at 2 a.m.",
    date: "2026-11-15",
    readingTime: "5 min read",
    tags: ["Linux", "Bash", "Python", "Testing"],
    accent: "#facc15",
  },
];

export const sortedPosts = [...posts].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
);

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatPostDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
