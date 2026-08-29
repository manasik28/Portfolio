import { useEffect, useRef, useState } from "react";
import { Cloud, GitBranch, Boxes, Terminal, LifeBuoy } from "lucide-react";

const skillGroups = [
  { title: "Cloud", icon: Cloud, items: ["Azure", "Azure VMs", "Key Vault", "Blob Storage"] },
  { title: "CI/CD", icon: GitBranch, items: ["Azure DevOps", "GitHub Actions", "YAML Pipelines"] },
  { title: "Containers", icon: Boxes, items: ["Docker", "Kubernetes", "Terraform"] },
  { title: "Automation", icon: Terminal, items: ["PowerShell", "REST APIs", "Git"] },
  { title: "Operations", icon: LifeBuoy, items: ["Production Support", "Incident Management", "Monitoring", "Troubleshooting"] },
];

function TimelineRow({ g, side }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const Icon = g.icon;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className={"timeline-row " + side}>
      <div className="timeline-dot-col"><div className="timeline-dot" /></div>
      <div ref={ref} className={"timeline-content" + (visible ? " in-view" : "")}>
        <div className="timeline-icon-badge"><Icon size={16} /></div>
        <p className="timeline-title">{g.title}</p>
        <div className="timeline-badges">
          {g.items.map((item) => (
            <span key={item} className="badge badge-cyan">{item}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-band band-cyan reveal">
      <div className="section-inner">
        <div className="gradient-bar" />
        <p className="font-mono text-xs text-[var(--color-accent-2)] tracking-widest mb-2">TECH STACK</p>
        <h2 className="text-3xl font-bold mb-2 text-center">The Skills Data Stream</h2>
        <p className="text-center text-sm text-[var(--color-muted)] mb-12">What I actually work with, day to day</p>

        <div className="timeline-wrap">
          <div className="timeline-line">
            <div className="timeline-pulse" />
          </div>
          {skillGroups.map((g, i) => (
            <TimelineRow key={g.title} g={g} side={i % 2 === 0 ? "side-left" : "side-right"} />
          ))}
        </div>
      </div>
    </section>
  );
}
