import { SiDocker, SiKubernetes, SiGithubactions, SiHelm } from "react-icons/si";

const iconMap = {
  "Docker": SiDocker,
  "Kubernetes": SiKubernetes,
  "GitHub Actions": SiGithubactions,
  "Helm": SiHelm,
};

const projects = [
  { name: "ci-pipeline-templates", desc: "Reusable GitHub Actions workflows for build/test/deploy.", tech: ["GitHub Actions", "Docker"], repo: "https://github.com/you/ci-pipeline-templates" },
  { name: "k8s-microservice-stack", desc: "Helm-based Kubernetes setup with Prometheus/Grafana monitoring.", tech: ["Kubernetes", "Helm"], repo: "https://github.com/you/k8s-microservice-stack" },
];

export default function Projects() {
  return (
<section id="projects" className="section band-amber reveal">
      <div className="gradient-bar" />
      <h2 className="text-3xl font-bold mb-6">Projects</h2>
      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((p) => (
          <div key={p.name} className="card p-5">
            <div className="flex items-center justify-between mb-2">
              <p className="font-mono text-sm">{p.name}</p>
              <span className="status-pill"><span className="dot" />passing</span>
            </div>
            <p className="text-sm text-[var(--color-muted)] mb-4">{p.desc}</p>
            <div className="flex flex-wrap gap-3 mb-4">
              {p.tech.map((t) => {
                const Icon = iconMap[t];
                return (
		<span key={t} className="inline-flex items-center gap-1.5 text-xs font-mono border border-[var(--color-border)] rounded px-2 py-1 text-[var(--color-muted)]">
                    {Icon && <Icon size={12} />}
                    {t}
                  </span>
                );
              })}
            </div>
            <a href={p.repo} target="_blank" rel="noreferrer" className="text-[var(--color-accent-2)] text-sm font-mono">view repo →</a>
          </div>
        ))}
      </div>
    </section>
  );
}
