import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    name: "CI/CD PIPELINE AUTOMATION",
    flow: "GitHub → Build → Test → Docker → Deploy",
    tech: ["GitHub Actions", "Docker", "Azure"],
    problem: "Manual deployment required repetitive steps.",
    solution: "Automated build, test and deployment using GitHub Actions.",
    repo: "https://github.com/you/ci-pipeline-templates",
    architecture: ["Developer", "GitHub", "GitHub Actions", "Docker Build", "Container Registry", "Azure", "Production"],
  },
  {
    name: "KUBERNETES MICROSERVICE STACK",
    flow: "Helm → Deploy → Autoscale → Monitor",
    tech: ["Kubernetes", "Helm", "Prometheus"],
    problem: "Services were deployed manually with no visibility into health or load.",
    solution: "Helm-based deployment with autoscaling and Prometheus/Grafana monitoring.",
    repo: "https://github.com/you/k8s-microservice-stack",
    architecture: ["Developer", "GitHub", "Helm Chart", "Kubernetes Cluster", "Prometheus", "Grafana Dashboard"],
  },
];

function ProjectCard({ p }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card p-6">
      <p className="font-mono text-sm font-semibold tracking-wide mb-3">{p.name}</p>
      <p className="font-mono text-xs text-[var(--color-accent-2)] mb-4">{p.flow}</p>

      <div className="flex flex-wrap gap-2 mb-5">
        {p.tech.map((t) => (
          <span key={t} className="badge badge-amber">{t}</span>
        ))}
      </div>

      <div className="mb-4">
        <p className="font-mono text-[11px] text-[var(--color-muted)] tracking-widest mb-1">PROBLEM</p>
        <p className="text-sm text-[var(--color-ink)]">{p.problem}</p>
      </div>

      <div className="mb-5">
        <p className="font-mono text-[11px] text-[var(--color-muted)] tracking-widest mb-1">SOLUTION</p>
        <p className="text-sm text-[var(--color-ink)]">{p.solution}</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <a href={p.repo} target="_blank" rel="noreferrer" className="btn-outline inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold">
          <FaGithub size={14} /> GitHub
        </a>
        <button onClick={() => setOpen(!open)} className="btn-outline inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold">
          {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          {open ? "Hide Architecture" : "View Architecture"}
        </button>
      </div>

      {open && (
        <div className="mt-5 pt-5 border-t border-[var(--color-border)]">
          <p className="font-mono text-[11px] text-[var(--color-muted)] tracking-widest mb-4">ARCHITECTURE</p>
          <div className="flex flex-col items-start gap-1">
            {p.architecture.map((step, i) => (
              <div key={step}>
                <span className="font-mono text-sm px-3 py-1.5 rounded-lg bg-[var(--color-surface-2)] border border-[var(--color-border)]">
                  {step}
                </span>
                {i < p.architecture.length - 1 && (
                  <div className="font-mono text-[var(--color-muted)] pl-4 py-0.5">↓</div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-band [band-x] reveal">
      <div className="gradient-bar" />
      <h2 className="text-3xl font-bold mb-8">Projects</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.name} p={p} />
        ))}
      </div>
    </section>
  );
}
