import { useEffect, useRef, useState } from "react";
import { GitBranch, Cloud, LifeBuoy, ChevronRight } from "lucide-react";

const roles = [
  {
    period: "2023 — 2026",
    title: "DEVOPS ENGINEER",
    subtitle: "Automation & DevOps",
    cards: [
      { icon: GitBranch, title: "CI/CD", desc: "Built and maintained multi-stage pipelines across Dev / QA / UAT / Production.", detail: "Placeholder — replace with your real pipeline details, tools used, and any measurable improvement (e.g. deploy time reduced)." },
      { icon: Cloud, title: "CLOUD AUTOMATION", desc: "Automated Azure infrastructure and deployment operations using PowerShell.", detail: "Placeholder — replace with specifics: what got automated, scale (how many VMs/resources), time saved." },
      { icon: LifeBuoy, title: "PRODUCTION SUPPORT", desc: "Investigated deployment failures, logs and production incidents through ServiceNow.", detail: "Placeholder — replace with incident volume, response time, or a notable issue you resolved." },
    ],
  },
];

function useCountUp(target, start) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let frame;
    const duration = 1200;
    const startTime = performance.now();
    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, target]);
  return value;
}

function ExperienceCard({ c }) {
  const [open, setOpen] = useState(false);
  const Icon = c.icon;
  return (
    <div
      className="card p-5 cursor-pointer"
      onClick={() => setOpen(!open)}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="icon-btn shrink-0"><Icon size={16} /></div>
        <p className="font-mono text-xs text-[var(--color-accent)] tracking-widest">{c.title}</p>
        <ChevronRight size={14} className={"ml-auto text-[var(--color-muted)] transition-transform " + (open ? "rotate-90" : "")} />
      </div>
      <p className="text-sm text-[var(--color-muted)] leading-6">{c.desc}</p>
      {open && (
        <p className="text-xs text-[var(--color-accent-2)] leading-5 mt-3 pt-3 border-t border-[var(--color-border)]">
          {c.detail}
        </p>
      )}
    </div>
  );
}

export default function Experience() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const years = useCountUp(3, inView);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="section-band reveal">
      <div className="section-inner">
        <div className="gradient-bar" />
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <p className="font-mono text-xs text-[var(--color-accent-2)] tracking-widest mb-2">EXPERIENCE</p>
            <h2 className="text-3xl font-bold">Duck Creek Technologies</h2>
          </div>
          <div className="text-right">
            <p className="step-num">{years}+</p>
            <p className="font-mono text-[10px] text-[var(--color-muted)] tracking-widest">YEARS EXPERIENCE</p>
          </div>
        </div>

        {roles.map((r, ri) => (
          <div key={r.title} className="relative pl-8 mb-2">
            {/* animated timeline line */}
            <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-[var(--color-border)] overflow-hidden">
              <div
                className="w-full bg-gradient-to-b from-[var(--color-accent)] to-[var(--color-accent-2)] transition-all duration-1000 ease-out"
                style={{ height: inView ? "100%" : "0%" }}
              />
            </div>
            <div className="absolute left-0 top-1 w-4 h-4 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-bg)]" />

            <p className="font-mono text-xs text-[var(--color-muted)] mb-1">{r.period}</p>
            <p className="text-lg font-semibold mb-1">{r.title}</p>
            <p className="text-sm text-[var(--color-muted)] mb-5">{r.subtitle}</p>

            <div className="grid sm:grid-cols-3 gap-4">
              {r.cards.map((c) => (
                <ExperienceCard key={c.title} c={c} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
