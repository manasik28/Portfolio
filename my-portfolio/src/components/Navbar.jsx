import { useState } from "react";
import { Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#how-i-work", label: "How I Work" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="#hero" className="navbar-logo">Manasi Khairnar</a>

        <div className="navbar-links hidden lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </div>

        <div className="navbar-right hidden lg:flex">
          <a href="https://github.com/manasik28" target="_blank" rel="noreferrer" className="icon-btn"><FaGithub size={16} /></a>
          <a href="https://www.linkedin.com/in/manasi-khairnar-a50731212/" target="_blank" rel="noreferrer" className="icon-btn"><FaLinkedin size={16} /></a>
          <a href="#contact" className="btn-primary px-4 py-2 rounded-lg text-xs font-semibold ml-2">Get in Touch</a>
        </div>

        <button className="lg:hidden icon-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden px-6 pb-5 flex flex-col gap-4 font-mono text-sm border-t border-[var(--color-border)] pt-4">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-[var(--color-muted)]">
              {l.label}
            </a>
          ))}
          <div className="flex gap-3 pt-2">
            <a href="https://github.com/manasik28" target="_blank" rel="noreferrer" className="icon-btn"><FaGithub size={16} /></a>
            <a href="https://www.linkedin.com/in/manasi-khairnar-a50731212/" target="_blank" rel="noreferrer" className="icon-btn"><FaLinkedin size={16} /></a>
          </div>
        </div>
      )}
    </nav>
  );
}
