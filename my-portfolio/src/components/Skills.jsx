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
      <div className="timeline-decoration"><Icon size={90} strokeWidth={1} /></div>
    </div>
  );
}
