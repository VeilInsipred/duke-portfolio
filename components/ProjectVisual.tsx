import type { CSSProperties, ReactNode } from "react";
import {
  Activity,
  Check,
  Cloud,
  FileCode2,
  HardDrive,
  Lock,
  ShieldCheck,
} from "lucide-react";
import type { Project } from "@/lib/content/projects";

function WindowBar({
  title,
  badge,
  badgeColor = "#5eead4",
}: {
  title: string;
  badge?: string;
  badgeColor?: string;
}) {
  return (
    <div
      className="flex items-center justify-between border-b border-white/[0.07] bg-white/[0.03] px-4 py-[2.2cqw]"
      style={{ fontSize: "2.15cqw" }}
    >
      <div className="flex items-center gap-[1.2cqw]">
        <span className="h-[1.7cqw] w-[1.7cqw] rounded-full bg-[#ff5f57]" />
        <span className="h-[1.7cqw] w-[1.7cqw] rounded-full bg-[#febc2e]" />
        <span className="h-[1.7cqw] w-[1.7cqw] rounded-full bg-[#28c840]" />
        <span className="ml-[0.8cqw] font-mono text-white/55">{title}</span>
      </div>
      {badge ? (
        <span
          className="inline-flex items-center gap-[0.7cqw] rounded-full border px-[1.6cqw] py-[0.5cqw] font-mono"
          style={{
            color: badgeColor,
            borderColor: `${badgeColor}44`,
            background: `${badgeColor}12`,
          }}
        >
          <span
            className="h-[1cqw] w-[1cqw] rounded-full"
            style={{ background: badgeColor }}
          />
          {badge}
        </span>
      ) : null}
    </div>
  );
}

function WebVisual() {
  return (
    <div className="absolute inset-0 flex flex-col">
      <div
        className="flex items-center justify-between border-b border-white/[0.07] bg-black/25 px-4 py-[2cqw]"
        style={{ fontSize: "2.1cqw" }}
      >
        <div className="flex items-center gap-[1.1cqw]">
          <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#ff5f57]" />
          <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#febc2e]" />
          <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#28c840]" />
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-[3cqw] py-[0.5cqw] font-mono text-white/60">
          celebrate-naija.com.ng
        </span>
        <span className="font-mono text-white/30">↗</span>
      </div>

      <div className="relative flex flex-1 items-center justify-between gap-3 px-[4.5cqw] pb-[3cqw]">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 90% at 82% 42%, rgba(52,211,153,0.28), transparent 62%), radial-gradient(50% 60% at 8% 100%, rgba(251,191,36,0.14), transparent 60%)",
          }}
        />
        <div className="relative z-[1] max-w-[62%]">
          <div
            className="font-mono tracking-[0.24em] text-[#86efac] uppercase"
            style={{ fontSize: "1.85cqw" }}
          >
            Independence Show · 2026
          </div>
          <div
            className="mt-[1.4cqw] font-extrabold tracking-[-0.04em] text-white"
            style={{ fontSize: "8.4cqw", lineHeight: 0.95 }}
          >
            CELEBRATE
            <br />
            <span
              style={{
                background: "linear-gradient(90deg,#86efac,#fde68a)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              NAIJA
            </span>
          </div>
          <div
            className="mt-[1.8cqw] flex items-center gap-[1.4cqw]"
            style={{ fontSize: "2cqw" }}
          >
            <span className="rounded-full bg-[#86efac] px-[2.4cqw] py-[1cqw] font-semibold text-[#052e1b]">
              Get Tickets
            </span>
            <span className="rounded-full border border-white/20 px-[2.4cqw] py-[1cqw] text-white/75">
              Register as vendor
            </span>
          </div>
        </div>

        <div className="relative z-[1] flex h-[42cqw] w-[28cqw] shrink-0 items-center justify-center">
          <div
            className="absolute h-[34cqw] w-[34cqw] rounded-full opacity-70 blur-[1px]"
            style={{
              background:
                "conic-gradient(from 210deg, #34d399, #fde68a, #34d399, #0ea5e9, #34d399)",
              maskImage: "radial-gradient(circle, transparent 54%, #000 56%)",
              WebkitMaskImage: "radial-gradient(circle, transparent 54%, #000 56%)",
            }}
          />
          <div className="absolute h-[23cqw] w-[23cqw] rounded-full border border-white/10 bg-[radial-gradient(circle_at_35%_30%,#1c3b34,#07120f)] shadow-[0_10px_30px_rgba(0,0,0,0.6)]" />
          <div
            className="relative text-center font-extrabold tracking-tight text-[#fde68a]"
            style={{ fontSize: "4.2cqw", lineHeight: 1 }}
          >
            NG
            <div
              className="mt-[0.6cqw] font-mono font-medium tracking-[0.14em] text-white/60"
              style={{ fontSize: "1.5cqw" }}
            >
              OCT · 01
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const pipelineStages = [
  { label: "Lint", color: "#5eead4" },
  { label: "Test", color: "#5eead4" },
  { label: "Build", color: "#60a5fa" },
  { label: "Scan", color: "#f472b6" },
  { label: "Push", color: "#a78bfa" },
  { label: "Deploy", color: "#fbbf24" },
];

function PipelineVisual() {
  return (
    <div className="absolute inset-0 flex flex-col">
      <WindowBar title="workflows / deploy.yml" badge="passing" />
      <div className="relative flex flex-1 flex-col justify-center gap-[2.4cqw] px-[3.6cqw] pb-[2.6cqw]">
        <div className="relative flex items-start justify-between">
          <div className="absolute top-[2.1cqw] right-[5cqw] left-[5cqw] h-px bg-gradient-to-r from-mint/60 via-sky/50 to-amber/60" />
          {pipelineStages.map((stage) => (
            <div
              key={stage.label}
              className="relative z-[1] flex flex-col items-center gap-[1cqw]"
              style={{ width: "13.5cqw" }}
            >
              <span
                className="flex items-center justify-center rounded-full border"
                style={{
                  width: "4.4cqw",
                  height: "4.4cqw",
                  background: "#0a1420",
                  borderColor: `${stage.color}88`,
                  boxShadow: `0 0 18px ${stage.color}30`,
                }}
              >
                <Check style={{ width: "2.4cqw", height: "2.4cqw", color: stage.color }} strokeWidth={3} />
              </span>
              <span
                className="rounded-lg border border-white/10 bg-white/[0.04] px-[1.2cqw] py-[0.5cqw] font-mono text-white/80"
                style={{ fontSize: "1.9cqw" }}
              >
                {stage.label}
              </span>
            </div>
          ))}
        </div>

        <div
          className="rounded-xl border border-white/[0.07] bg-black/35 px-[2.6cqw] py-[2cqw] font-mono leading-relaxed"
          style={{ fontSize: "1.85cqw" }}
        >
          <div className="text-white/45">
            <span className="text-mint">$</span> gh run view --log
          </div>
          <div className="text-mint">✓ tests passed · coverage gate ok</div>
          <div className="text-sky">✓ trivy image scan — no HIGH / CRITICAL findings</div>
          <div className="text-amber">✓ deploy smoke test — /health 200 OK</div>
        </div>
      </div>
    </div>
  );
}

const tfResources = [
  { icon: Cloud, label: "aws_vpc.main", value: "10.0.0.0/16", color: "#a78bfa" },
  { icon: HardDrive, label: "aws_s3_bucket", value: "encrypted · versioned", color: "#5eead4" },
  { icon: Lock, label: "aws_iam_role", value: "least privilege", color: "#fbbf24" },
  { icon: Activity, label: "aws_cloudwatch", value: "logs + alarms", color: "#f472b6" },
];

function TerraformVisual() {
  return (
    <div className="absolute inset-0 flex flex-col">
      <WindowBar title="infra/ · terraform apply" badge="LocalStack · $0" badgeColor="#a78bfa" />
      <div className="grid flex-1 grid-cols-[1.12fr_0.88fr] gap-[2.4cqw] px-[3.4cqw] pt-[2.4cqw] pb-[3cqw]">
        <div
          className="flex flex-col justify-center gap-[0.8cqw] rounded-xl border border-white/[0.07] bg-black/35 px-[2.4cqw] py-[2cqw] font-mono leading-relaxed"
          style={{ fontSize: "1.82cqw" }}
        >
          <div className="text-white/45">
            <span className="text-violet">$</span> terraform apply -auto-approve
          </div>
          <div className="text-mint">+ module.network.aws_vpc.main</div>
          <div className="text-mint">+ module.network.aws_subnet.public_a</div>
          <div className="text-mint">+ module.storage.aws_s3_bucket.artifacts</div>
          <div className="text-mint">+ module.iam.aws_iam_role.app</div>
          <div className="text-mint">+ module.monitoring.aws_cloudwatch_log_group.api</div>
          <div className="mt-[0.8cqw] text-white/85">
            Apply complete! <span className="text-violet">Resources: 18 added.</span>
          </div>
        </div>

        <div className="grid grid-cols-2 content-center gap-[1.6cqw]">
          {tfResources.map((res) => {
            const Icon = res.icon;
            return (
              <div
                key={res.label}
                className="rounded-xl border border-white/[0.08] bg-white/[0.035] px-[1.8cqw] py-[1.6cqw]"
              >
                <Icon style={{ width: "3.4cqw", height: "3.4cqw", color: res.color }} />
                <div
                  className="mt-[1cqw] font-mono text-white/85"
                  style={{ fontSize: "1.75cqw" }}
                >
                  {res.label}
                </div>
                <div
                  className="font-mono text-white/40"
                  style={{ fontSize: "1.55cqw" }}
                >
                  {res.value}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const alerts = [
  { name: "HighErrorRate", state: "ok" },
  { name: "HighLatencyP95", state: "ok" },
  { name: "PodRestartLoop", state: "ok" },
  { name: "TargetDown", state: "warn" },
];

function ObservabilityVisual() {
  return (
    <div className="absolute inset-0 flex flex-col">
      <WindowBar title="grafana / cluster-overview" badge="live" badgeColor="#f472b6" />
      <div className="flex flex-1 flex-col gap-[2cqw] px-[3.4cqw] pt-[2.4cqw] pb-[2.8cqw]">
        <div className="grid grid-cols-4 gap-[1.8cqw]">
          {[
            { label: "Request rate", value: "128", unit: "req/s", color: "#5eead4" },
            { label: "Error rate", value: "0.41", unit: "%", color: "#f472b6" },
            { label: "p95 latency", value: "182", unit: "ms", color: "#60a5fa" },
            { label: "Targets up", value: "6/6", unit: "", color: "#fbbf24" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/[0.08] bg-white/[0.035] px-[1.8cqw] py-[1.4cqw]"
            >
              <div className="font-mono text-white/45" style={{ fontSize: "1.55cqw" }}>
                {stat.label}
              </div>
              <div
                className="mt-[0.4cqw] font-extrabold tracking-tight"
                style={{ fontSize: "3.4cqw", color: stat.color, lineHeight: 1.1 }}
              >
                {stat.value}
                <span
                  className="ml-[0.4cqw] font-mono font-medium text-white/45"
                  style={{ fontSize: "1.5cqw" }}
                >
                  {stat.unit}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[1.45fr_0.85fr] gap-[1.8cqw]">
          {/* chart */}
          <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-black/30 p-[1.8cqw]">
            <div className="flex items-center justify-between">
              <span className="font-mono text-white/55" style={{ fontSize: "1.65cqw" }}>
                http_requests_total
              </span>
              <span className="font-mono text-mint" style={{ fontSize: "1.5cqw" }}>
                last 6h
              </span>
            </div>
            <svg
              viewBox="0 0 320 110"
              preserveAspectRatio="none"
              className="mt-[1cqw] h-[78%] w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="pv-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#5eead4" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#5eead4" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0,86 C22,80 30,58 50,62 C72,66 80,42 102,48 C126,54 136,70 158,56 C180,42 190,28 214,36 C238,44 248,22 272,26 C292,30 306,14 320,18 L320,110 L0,110 Z"
                fill="url(#pv-area)"
              />
              <path
                d="M0,86 C22,80 30,58 50,62 C72,66 80,42 102,48 C126,54 136,70 158,56 C180,42 190,28 214,36 C238,44 248,22 272,26 C292,30 306,14 320,18"
                fill="none"
                stroke="#5eead4"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M0,98 C30,96 44,88 66,92 C90,96 108,82 132,86 C158,90 172,76 196,80 C222,84 240,66 264,72 C288,78 302,62 320,66"
                fill="none"
                stroke="#f472b6"
                strokeWidth="1.6"
                strokeDasharray="4 4"
                opacity="0.75"
              />
            </svg>
          </div>

          {/* alerts */}
          <div className="flex flex-col justify-center gap-[1.2cqw] rounded-xl border border-white/[0.08] bg-black/30 px-[1.8cqw] py-[1.6cqw]">
            <div className="font-mono text-white/45" style={{ fontSize: "1.55cqw" }}>
              alert rules
            </div>
            {alerts.map((alert) => (
              <div
                key={alert.name}
                className="flex items-center justify-between gap-[0.8cqw]"
                style={{ fontSize: "1.72cqw" }}
              >
                <span className="truncate font-mono text-white/75">{alert.name}</span>
                <span
                  className="shrink-0 rounded-full px-[1.2cqw] py-[0.25cqw] font-mono"
                  style={{
                    fontSize: "1.35cqw",
                    color: alert.state === "ok" ? "#5eead4" : "#fbbf24",
                    background: alert.state === "ok" ? "rgba(94,234,212,0.1)" : "rgba(251,191,36,0.12)",
                  }}
                >
                  {alert.state === "ok" ? "OK" : "PENDING"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const scripts = [
  { icon: HardDrive, name: "backup-rotate.sh", color: "#facc15" },
  { icon: Activity, name: "disk-check.sh", color: "#5eead4" },
  { icon: ShieldCheck, name: "service-health.sh", color: "#60a5fa" },
  { icon: FileCode2, name: "sysreport.py", color: "#a78bfa" },
];

function ToolkitVisual() {
  return (
    <div className="absolute inset-0 flex flex-col">
      <WindowBar title="bash · ops-toolkit" badge="ShellCheck ✓" badgeColor="#facc15" />
      <div className="grid flex-1 grid-cols-[1.15fr_0.85fr] gap-[2.2cqw] px-[3.4cqw] pt-[2.4cqw] pb-[2.8cqw]">
        <div
          className="flex flex-col justify-center gap-[0.9cqw] rounded-xl border border-white/[0.07] bg-black/35 px-[2.4cqw] py-[2cqw] font-mono leading-relaxed"
          style={{ fontSize: "1.8cqw" }}
        >
          <div className="text-white/45">
            <span className="text-amber">$</span> ./backup-rotate.sh --dry-run
          </div>
          <div className="text-white/70">[dry-run] archive /srv/app</div>
          <div className="text-mint">  → /backups/app-2026-12-18.tar.gz</div>
          <div className="text-white/70">[dry-run] keep 7 · prune 3 expired</div>
          <div className="mt-[0.6cqw] text-white/45">
            <span className="text-amber">$</span> bats tests/
          </div>
          <div className="text-mint">✓ 7/7 bats tests passed</div>
          <div className="text-sky">✓ python -m pytest — 6 passed</div>
        </div>

        <div className="grid grid-cols-1 content-center gap-[1.4cqw]">
          {scripts.map((script) => {
            const Icon = script.icon;
            return (
              <div
                key={script.name}
                className="flex items-center gap-[1.6cqw] rounded-xl border border-white/[0.08] bg-white/[0.035] px-[1.9cqw] py-[1.35cqw]"
              >
                <Icon style={{ width: "2.9cqw", height: "2.9cqw", color: script.color }} />
                <span
                  className="font-mono text-white/80"
                  style={{ fontSize: "1.8cqw" }}
                >
                  {script.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const visuals: Record<Project["preview"], () => ReactNode> = {
  web: WebVisual,
  pipeline: PipelineVisual,
  terraform: TerraformVisual,
  observability: ObservabilityVisual,
  toolkit: ToolkitVisual,
};

export default function ProjectVisual({
  project,
  className = "",
  style,
}: {
  project: Project;
  className?: string;
  style?: CSSProperties;
}) {
  const Visual = visuals[project.preview];
  return (
    <div
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/[0.08] ${className}`}
      style={{
        containerType: "inline-size",
        background: `radial-gradient(90% 90% at 15% 0%, ${project.accent}1f, transparent 55%), linear-gradient(160deg, #0c1623, #070c13)`,
        ...style,
      }}
      aria-hidden="true"
    >
      <Visual />
    </div>
  );
}
