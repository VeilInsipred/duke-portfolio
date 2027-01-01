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

const ink = "#1c1c2b";
const muted = "#6f7089";
const faint = "#a7a8bc";
const hairline = "rgba(28,28,48,0.07)";

function WindowBar({
  title,
  badge,
  badgeColor = "#1e9e7c",
}: {
  title: string;
  badge?: string;
  badgeColor?: string;
}) {
  return (
    <div
      className="flex items-center justify-between border-b px-[3.2cqw] py-[2cqw]"
      style={{
        fontSize: "2.05cqw",
        borderColor: hairline,
        background: "rgba(255,255,255,0.55)",
      }}
    >
      <div className="flex items-center gap-[1.1cqw]">
        <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#ff6b60]" />
        <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#ffc14d]" />
        <span className="h-[1.6cqw] w-[1.6cqw] rounded-full bg-[#45c760]" />
        <span className="ml-[0.8cqw] font-mono" style={{ color: muted }}>
          {title}
        </span>
      </div>
      {badge ? (
        <span
          className="inline-flex items-center gap-[0.6cqw] rounded-full border px-[1.5cqw] py-[0.45cqw] font-mono font-medium"
          style={{
            color: badgeColor,
            borderColor: `${badgeColor}3d`,
            background: `${badgeColor}12`,
          }}
        >
          <span
            className="h-[0.9cqw] w-[0.9cqw] rounded-full"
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
        className="flex items-center justify-between border-b px-[3.2cqw] py-[1.9cqw]"
        style={{
          fontSize: "1.95cqw",
          borderColor: hairline,
          background: "rgba(255,255,255,0.55)",
        }}
      >
        <div className="flex items-center gap-[1.1cqw]">
          <span className="h-[1.5cqw] w-[1.5cqw] rounded-full bg-[#ff6b60]" />
          <span className="h-[1.5cqw] w-[1.5cqw] rounded-full bg-[#ffc14d]" />
          <span className="h-[1.5cqw] w-[1.5cqw] rounded-full bg-[#45c760]" />
        </div>
        <span
          className="rounded-full border border-white bg-white/80 px-[3cqw] py-[0.45cqw] font-mono shadow-[0_2px_8px_rgba(64,68,120,0.08)]"
          style={{ color: muted }}
        >
          celebrate-naija.com.ng
        </span>
        <span className="font-mono" style={{ color: faint }}>
          ↗
        </span>
      </div>

      <div className="relative flex flex-1 items-center justify-between gap-[2cqw] px-[4.2cqw] pb-[2.6cqw]">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(72% 92% at 84% 40%, rgba(30,158,124,0.2), transparent 62%), radial-gradient(52% 62% at 6% 100%, rgba(217,154,53,0.17), transparent 60%)",
          }}
        />
        <div className="relative z-[1] max-w-[62%]">
          <div
            className="font-mono tracking-[0.22em] uppercase"
            style={{ fontSize: "1.8cqw", color: "#1e9e7c" }}
          >
            Independence Show · 2026
          </div>
          <div
            className="mt-[1.2cqw] font-extrabold tracking-[-0.04em]"
            style={{ fontSize: "8.2cqw", lineHeight: 0.95, color: ink }}
          >
            CELEBRATE
            <br />
            <span
              style={{
                background: "linear-gradient(90deg,#1e9e7c,#d99a35)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              NAIJA
            </span>
          </div>
          <div
            className="mt-[1.7cqw] flex items-center gap-[1.3cqw]"
            style={{ fontSize: "1.95cqw" }}
          >
            <span className="rounded-full bg-[#17171f] px-[2.3cqw] py-[0.95cqw] font-semibold text-white shadow-[0_8px_16px_-8px_rgba(18,18,28,0.6)]">
              Get Tickets
            </span>
            <span className="rounded-full border border-white bg-white/70 px-[2.3cqw] py-[0.95cqw] font-medium text-[#4c4d62]">
              Register as vendor
            </span>
          </div>
        </div>

        <div className="relative z-[1] flex h-[42cqw] w-[28cqw] shrink-0 items-center justify-center">
          <div
            className="absolute h-[33cqw] w-[33cqw] rounded-full opacity-80"
            style={{
              background:
                "conic-gradient(from 210deg, #1e9e7c, #ecc46e, #1e9e7c, #7c6cf6, #1e9e7c)",
              maskImage: "radial-gradient(circle, transparent 55%, #000 57%)",
              WebkitMaskImage: "radial-gradient(circle, transparent 55%, #000 57%)",
            }}
          />
          <div
            className="absolute h-[22cqw] w-[22cqw] rounded-full border border-white"
            style={{
              background:
                "radial-gradient(circle at 36% 30%, #ffffff 0%, #f4f2fd 55%, #e4e0f8 100%)",
              boxShadow:
                "0 12px 26px -12px rgba(64,68,120,0.38), inset 0 1px 0 #ffffff",
            }}
          />
          <div
            className="relative text-center font-extrabold tracking-tight"
            style={{ fontSize: "4.1cqw", lineHeight: 1, color: ink }}
          >
            NG
            <div
              className="mt-[0.6cqw] font-mono font-medium tracking-[0.14em]"
              style={{ fontSize: "1.45cqw", color: muted }}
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
  { label: "Lint", color: "#1e9e7c" },
  { label: "Test", color: "#1e9e7c" },
  { label: "Build", color: "#3f68d6" },
  { label: "Scan", color: "#c93b7d" },
  { label: "Push", color: "#6d5be6" },
  { label: "Deploy", color: "#b9781a" },
];

function PipelineVisual() {
  return (
    <div className="absolute inset-0 flex flex-col">
      <WindowBar title="workflows / deploy.yml" badge="passing" />
      <div className="relative flex flex-1 flex-col justify-center gap-[2.3cqw] px-[3.6cqw] pb-[2.4cqw]">
        <div className="relative flex items-start justify-between">
          <div
            className="absolute top-[2cqw] right-[5cqw] left-[5cqw] h-px"
            style={{
              background:
                "linear-gradient(90deg, rgba(30,158,124,0.45), rgba(109,91,230,0.45), rgba(185,120,26,0.45))",
            }}
          />
          {pipelineStages.map((stage) => (
            <div
              key={stage.label}
              className="relative z-[1] flex flex-col items-center gap-[1cqw]"
              style={{ width: "13.5cqw" }}
            >
              <span
                className="flex items-center justify-center rounded-full border bg-white"
                style={{
                  width: "4.2cqw",
                  height: "4.2cqw",
                  borderColor: `${stage.color}55`,
                  boxShadow: `0 8px 16px -8px ${stage.color}88, inset 0 1px 0 #ffffff`,
                }}
              >
                <Check
                  style={{ width: "2.3cqw", height: "2.3cqw", color: stage.color }}
                  strokeWidth={3}
                />
              </span>
              <span
                className="rounded-lg border border-white bg-white/80 px-[1.2cqw] py-[0.45cqw] font-mono font-medium shadow-[0_2px_6px_rgba(64,68,120,0.06)]"
                style={{ fontSize: "1.85cqw", color: "#4c4d62" }}
              >
                {stage.label}
              </span>
            </div>
          ))}
        </div>

        <div
          className="rounded-xl border px-[2.6cqw] py-[1.8cqw] font-mono leading-relaxed shadow-[0_3px_10px_rgba(64,68,120,0.05)]"
          style={{
            fontSize: "1.82cqw",
            background: "rgba(247,246,252,0.92)",
            borderColor: hairline,
          }}
        >
          <div style={{ color: faint }}>
            <span style={{ color: "#1e9e7c" }}>$</span> gh run view --log
          </div>
          <div style={{ color: "#127a5f" }}>✓ tests passed · coverage gate ok</div>
          <div style={{ color: "#2f5cc7" }}>
            ✓ trivy image scan — no HIGH / CRITICAL findings
          </div>
          <div style={{ color: "#9a6417" }}>
            ✓ deploy smoke test — /health 200 OK
          </div>
        </div>
      </div>
    </div>
  );
}

const tfResources = [
  { icon: Cloud, label: "aws_vpc.main", value: "10.0.0.0/16", color: "#6d5be6" },
  { icon: HardDrive, label: "aws_s3_bucket", value: "encrypted · versioned", color: "#14848a" },
  { icon: Lock, label: "aws_iam_role", value: "least privilege", color: "#b9781a" },
  { icon: Activity, label: "aws_cloudwatch", value: "logs + alarms", color: "#c93b7d" },
];

function TerraformVisual() {
  return (
    <div className="absolute inset-0 flex flex-col">
      <WindowBar
        title="infra/ · terraform apply"
        badge="LocalStack · $0"
        badgeColor="#6d5be6"
      />
      <div className="grid flex-1 grid-cols-[1.12fr_0.88fr] gap-[2.2cqw] px-[3.4cqw] pt-[2.3cqw] pb-[2.8cqw]">
        <div
          className="flex flex-col justify-center gap-[0.7cqw] rounded-xl border px-[2.3cqw] py-[1.9cqw] font-mono leading-relaxed shadow-[0_3px_10px_rgba(64,68,120,0.05)]"
          style={{
            fontSize: "1.78cqw",
            background: "rgba(247,246,252,0.92)",
            borderColor: hairline,
          }}
        >
          <div style={{ color: faint }}>
            <span style={{ color: "#6d5be6" }}>$</span> terraform apply -auto-approve
          </div>
          <div style={{ color: "#127a5f" }}>+ module.network.aws_vpc.main</div>
          <div style={{ color: "#127a5f" }}>+ module.network.aws_subnet.public_a</div>
          <div style={{ color: "#127a5f" }}>+ module.storage.aws_s3_bucket.artifacts</div>
          <div style={{ color: "#127a5f" }}>+ module.iam.aws_iam_role.app</div>
          <div style={{ color: "#127a5f" }}>+ module.monitoring.aws_cloudwatch_log_group.api</div>
          <div className="mt-[0.7cqw]" style={{ color: ink }}>
            Apply complete!{" "}
            <span style={{ color: "#6d5be6" }}>Resources: 18 added.</span>
          </div>
        </div>

        <div className="grid grid-cols-2 content-center gap-[1.5cqw]">
          {tfResources.map((res) => {
            const Icon = res.icon;
            return (
              <div
                key={res.label}
                className="rounded-xl border border-white bg-white/75 px-[1.7cqw] py-[1.5cqw] shadow-[0_4px_12px_-6px_rgba(64,68,120,0.16)]"
              >
                <span
                  className="inline-flex items-center justify-center rounded-[0.8cqw]"
                  style={{
                    width: "4.2cqw",
                    height: "4.2cqw",
                    background: `${res.color}16`,
                  }}
                >
                  <Icon
                    style={{
                      width: "2.5cqw",
                      height: "2.5cqw",
                      color: res.color,
                    }}
                  />
                </span>
                <div
                  className="mt-[0.9cqw] font-mono font-semibold"
                  style={{ fontSize: "1.7cqw", color: ink }}
                >
                  {res.label}
                </div>
                <div
                  className="font-mono"
                  style={{ fontSize: "1.5cqw", color: muted }}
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
      <WindowBar
        title="grafana / cluster-overview"
        badge="live"
        badgeColor="#c93b7d"
      />
      <div className="flex flex-1 flex-col gap-[1.9cqw] px-[3.4cqw] pt-[2.3cqw] pb-[2.6cqw]">
        <div className="grid grid-cols-4 gap-[1.7cqw]">
          {[
            { label: "Request rate", value: "128", unit: "req/s", color: "#14848a" },
            { label: "Error rate", value: "0.41", unit: "%", color: "#c93b7d" },
            { label: "p95 latency", value: "182", unit: "ms", color: "#3f68d6" },
            { label: "Targets up", value: "6/6", unit: "", color: "#b9781a" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white bg-white/75 px-[1.7cqw] py-[1.35cqw] shadow-[0_4px_12px_-6px_rgba(64,68,120,0.16)]"
            >
              <div
                className="font-mono"
                style={{ fontSize: "1.5cqw", color: muted }}
              >
                {stat.label}
              </div>
              <div
                className="mt-[0.4cqw] font-extrabold tracking-tight"
                style={{ fontSize: "3.3cqw", color: stat.color, lineHeight: 1.1 }}
              >
                {stat.value}
                <span
                  className="ml-[0.4cqw] font-mono font-medium"
                  style={{ fontSize: "1.45cqw", color: muted }}
                >
                  {stat.unit}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-[1.45fr_0.85fr] gap-[1.7cqw]">
          {/* chart */}
          <div
            className="relative overflow-hidden rounded-xl border p-[1.7cqw]"
            style={{ background: "rgba(255,255,255,0.72)", borderColor: hairline }}
          >
            <div className="flex items-center justify-between">
              <span
                className="font-mono font-medium"
                style={{ fontSize: "1.6cqw", color: muted }}
              >
                http_requests_total
              </span>
              <span
                className="font-mono"
                style={{ fontSize: "1.45cqw", color: "#14848a" }}
              >
                last 6h
              </span>
            </div>
            <svg
              viewBox="0 0 320 110"
              preserveAspectRatio="none"
              className="mt-[0.8cqw] h-[78%] w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="pv-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#7c6cf6" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#7c6cf6" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="28" x2="320" y2="28" stroke="rgba(28,28,48,0.05)" />
              <line x1="0" y1="58" x2="320" y2="58" stroke="rgba(28,28,48,0.05)" />
              <line x1="0" y1="88" x2="320" y2="88" stroke="rgba(28,28,48,0.05)" />
              <path
                d="M0,86 C22,80 30,58 50,62 C72,66 80,42 102,48 C126,54 136,70 158,56 C180,42 190,28 214,36 C238,44 248,22 272,26 C292,30 306,14 320,18 L320,110 L0,110 Z"
                fill="url(#pv-area)"
              />
              <path
                d="M0,86 C22,80 30,58 50,62 C72,66 80,42 102,48 C126,54 136,70 158,56 C180,42 190,28 214,36 C238,44 248,22 272,26 C292,30 306,14 320,18"
                fill="none"
                stroke="#6d5be6"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M0,98 C30,96 44,88 66,92 C90,96 108,82 132,86 C158,90 172,76 196,80 C222,84 240,66 264,72 C288,78 302,62 320,66"
                fill="none"
                stroke="#c93b7d"
                strokeWidth="1.6"
                strokeDasharray="4 4"
                opacity="0.7"
              />
            </svg>
          </div>

          {/* alerts */}
          <div
            className="flex flex-col justify-center gap-[1.15cqw] rounded-xl border px-[1.7cqw] py-[1.5cqw]"
            style={{ background: "rgba(255,255,255,0.72)", borderColor: hairline }}
          >
            <div
              className="font-mono"
              style={{ fontSize: "1.5cqw", color: muted }}
            >
              alert rules
            </div>
            {alerts.map((alert) => (
              <div
                key={alert.name}
                className="flex items-center justify-between gap-[0.8cqw]"
                style={{ fontSize: "1.68cqw" }}
              >
                <span
                  className="truncate font-mono font-medium"
                  style={{ color: "#4c4d62" }}
                >
                  {alert.name}
                </span>
                <span
                  className="shrink-0 rounded-full px-[1.15cqw] py-[0.22cqw] font-mono font-medium"
                  style={{
                    fontSize: "1.3cqw",
                    color: alert.state === "ok" ? "#14846a" : "#9a6417",
                    background:
                      alert.state === "ok"
                        ? "rgba(30,158,124,0.12)"
                        : "rgba(185,120,26,0.14)",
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
  { icon: HardDrive, name: "backup-rotate.sh", color: "#b9781a" },
  { icon: Activity, name: "disk-check.sh", color: "#14848a" },
  { icon: ShieldCheck, name: "service-health.sh", color: "#3f68d6" },
  { icon: FileCode2, name: "sysreport.py", color: "#6d5be6" },
];

function ToolkitVisual() {
  return (
    <div className="absolute inset-0 flex flex-col">
      <WindowBar
        title="bash · ops-toolkit"
        badge="ShellCheck ✓"
        badgeColor="#b9781a"
      />
      <div className="grid flex-1 grid-cols-[1.15fr_0.85fr] gap-[2.1cqw] px-[3.4cqw] pt-[2.3cqw] pb-[2.7cqw]">
        <div
          className="flex flex-col justify-center gap-[0.85cqw] rounded-xl border px-[2.3cqw] py-[1.9cqw] font-mono leading-relaxed shadow-[0_3px_10px_rgba(64,68,120,0.05)]"
          style={{
            fontSize: "1.76cqw",
            background: "rgba(247,246,252,0.92)",
            borderColor: hairline,
          }}
        >
          <div style={{ color: faint }}>
            <span style={{ color: "#b9781a" }}>$</span> ./backup-rotate.sh --dry-run
          </div>
          <div style={{ color: "#4c4d62" }}>[dry-run] archive /srv/app</div>
          <div style={{ color: "#127a5f" }}>  → /backups/app-2026-12-18.tar.gz</div>
          <div style={{ color: "#4c4d62" }}>[dry-run] keep 7 · prune 3 expired</div>
          <div className="mt-[0.55cqw]" style={{ color: faint }}>
            <span style={{ color: "#b9781a" }}>$</span> bats tests/
          </div>
          <div style={{ color: "#127a5f" }}>✓ 7/7 bats tests passed</div>
          <div style={{ color: "#2f5cc7" }}>✓ python -m pytest — 6 passed</div>
        </div>

        <div className="grid grid-cols-1 content-center gap-[1.3cqw]">
          {scripts.map((script) => {
            const Icon = script.icon;
            return (
              <div
                key={script.name}
                className="flex items-center gap-[1.5cqw] rounded-xl border border-white bg-white/75 px-[1.8cqw] py-[1.25cqw] shadow-[0_4px_12px_-6px_rgba(64,68,120,0.16)]"
              >
                <span
                  className="inline-flex items-center justify-center rounded-[0.75cqw]"
                  style={{
                    width: "3.8cqw",
                    height: "3.8cqw",
                    background: `${script.color}16`,
                  }}
                >
                  <Icon
                    style={{
                      width: "2.3cqw",
                      height: "2.3cqw",
                      color: script.color,
                    }}
                  />
                </span>
                <span
                  className="font-mono font-medium"
                  style={{ fontSize: "1.72cqw", color: "#3a3b50" }}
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
      className={`relative aspect-[16/10] w-full overflow-hidden rounded-[1.15rem] border border-white/85 ${className}`}
      style={{
        containerType: "inline-size",
        background: `radial-gradient(100% 100% at 12% 0%, ${project.accent}20, transparent 58%), linear-gradient(160deg, #fdfcff 0%, #f1f0f9 100%)`,
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.9)",
        ...style,
      }}
      aria-hidden="true"
    >
      <Visual />
    </div>
  );
}
