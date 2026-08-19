import { Boxes, Cloud, GitBranch, Activity, FileCode2, Terminal } from "lucide-react";

const skillGroups = [
  { title: "CI/CD", icon: GitBranch, items: ["GitHub Actions", "Jenkins"] },
  { title: "Containers", icon: Boxes, items: ["Docker", "Kubernetes"] },
  { title: "Cloud", icon: Cloud, items: ["AWS", "Azure"] },
  { title: "IaC", icon: FileCode2, items: ["Terraform", "Ansible"] },
  { title: "Monitoring", icon: Activity, items: ["Prometheus", "Grafana"] },
  { title: "Scripting", icon: Terminal, items: ["Bash", "Python", "Shell"] },
];

export default function Skills() {
  return (
	<section id="skills" className="section band-cyan reveal">
      <div className="gradient-bar" />
      <h2 className="text-3xl font-bold mb-6">Skills</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skillGroups.map((g) => {
          const Icon = g.icon;
          return (
            <div key={g.title} className="card p-5">
              <div className="flex items-center gap-2 mb-3">
                <Icon size={16} color="var(--color-cyan)" />
                <p className="font-mono text-xs text-[var(--color-accent-2)]">{g.title}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <span key={i} className="text-xs font-mono border border-[var(--color-border)] bg-[var(--color-surface-2)] rounded px-2 py-1 text-[var(--color-muted)]">{i}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
