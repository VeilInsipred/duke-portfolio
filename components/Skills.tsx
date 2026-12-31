import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import LogoIcon from "@/components/LogoIcon";
import { skillGroups, toolStrip } from "@/lib/content/skills";

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="container-x">
        <SectionHeader
          eyebrow="Tools & Skills"
          title={
            <>
              The stack I use to <span className="text-gradient">build &amp; operate</span>
            </>
          }
          sub="A practical toolkit spanning cloud, containers, infrastructure as code, delivery automation and observability."
        />

        <Reveal>
          <div className="mt-10 grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-10">
            {toolStrip.map((tool) => (
              <div key={tool.slug} className="logo-tile">
                <LogoIcon slug={tool.slug} className="h-[1.65rem] w-[1.65rem]" />
                <span>{tool.name}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={(index % 4) * 0.05}>
              <div className="glass card-hover h-full p-5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      background: group.accent,
                      boxShadow: `0 0 12px ${group.accent}99`,
                    }}
                  />
                  <h3 className="text-[0.92rem] font-bold tracking-tight text-white">
                    {group.title}
                  </h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[0.68rem] text-[var(--muted-strong)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
