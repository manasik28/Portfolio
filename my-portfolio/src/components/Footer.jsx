import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] py-10 mt-10">
      <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-[var(--color-muted)]">built with react · tailwind · deployed on netlify</p>
        <div className="flex gap-4">
          <a href="https://github.com/your-username" target="_blank" rel="noreferrer" className="text-[var(--color-muted)] hover:text-[var(--color-accent-2)] transition"><FaGithub size={18} /></a>
          <a href="https://linkedin.com/in/your-profile" target="_blank" rel="noreferrer" className="text-[var(--color-muted)] hover:text-[var(--color-accent-2)] transition"><FaLinkedin size={18} /></a>
          <a href="mailto:you@example.com" className="text-[var(--color-muted)] hover:text-[var(--color-accent-2)] transition"><FaEnvelope size={18} /></a>
        </div>
      </div>
    </footer>
  );
}
