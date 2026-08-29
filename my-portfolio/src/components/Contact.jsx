import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, MapPin, Clock, Send, CheckCircle2, XCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const SERVICE_ID = "YOUR_SERVICE_ID";
const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const PUBLIC_KEY = "YOUR_PUBLIC_KEY";

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null); // null | "success" | "error"

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    setResult(null);
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, e.target, { publicKey: PUBLIC_KEY });
      setResult("success");
      e.target.reset();
    } catch {
      setResult("error");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="section-band reveal">
      <div className="section-inner">
        <div className="gradient-bar" />
        <p className="font-mono text-xs text-[var(--color-accent-2)] tracking-widest mb-2">GET IN TOUCH</p>
        <h2 className="text-3xl font-bold mb-3">Let's <span className="gradient-text">Connect</span></h2>
        <p className="text-[var(--color-muted)] mb-10 max-w-md">
          Have an opportunity, question, or just want to talk DevOps? I usually reply within 24 hours.
        </p>

        <div className="grid md:grid-cols-5 gap-6">
          {/* LEFT — info card */}
          <div className="md:col-span-2 card p-6 h-fit">
            <p className="font-semibold mb-4">Contact Info</p>

            <a href="mailto:you@example.com" className="contact-info-item">
              <div className="icon-btn shrink-0"><Mail size={16} /></div>
              <div>
                <p className="text-xs text-[var(--color-muted)]">Email</p>
                <p className="text-sm">manasikhairnar108@gmail.com</p>
              </div>
            </a>

            <div className="contact-info-item">
              <div className="icon-btn shrink-0"><MapPin size={16} /></div>
              <div>
                <p className="text-xs text-[var(--color-muted)]">Location</p>
                <p className="text-sm">India</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="icon-btn shrink-0"><Clock size={16} /></div>
              <div>
                <p className="text-xs text-[var(--color-muted)]">Response time</p>
                <p className="text-sm">Within 24 hours</p>
              </div>
            </div>

            <div className="flex gap-3 mt-4 pt-4 border-t border-[var(--color-border)]">
              <a href="https://github.com/manasik28" target="_blank" rel="noreferrer" className="icon-btn"><FaGithub size={16} /></a>
              <a href="https://www.linkedin.com/in/manasi-khairnar-a50731212/" target="_blank" rel="noreferrer" className="icon-btn"><FaLinkedin size={16} /></a>
            </div>
          </div>

          {/* RIGHT — form */}
          <form onSubmit={handleSubmit} className="md:col-span-3 card p-6 space-y-5">
            <div className="input-group">
              <input name="user_name" type="text" placeholder=" " required className="input-field" />
              <label className="input-label">Your Name</label>
            </div>

            <div className="input-group">
              <input name="user_email" type="email" placeholder=" " required className="input-field" />
              <label className="input-label">Your Email</label>
            </div>

            <div className="input-group">
              <textarea name="message" placeholder=" " required rows={5} className="input-field resize-none" />
              <label className="input-label">Your Message</label>
            </div>

            <button type="submit" disabled={sending} className="submit-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold">
              {sending ? (
                <>
                  <span className="spinner" /> Sending…
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </button>

            {result === "success" && (
              <div className="feedback-banner flex items-center gap-2 text-sm text-[var(--color-emerald)] bg-[rgba(52,211,153,0.1)] border border-[rgba(52,211,153,0.3)] rounded-lg px-4 py-3">
                <CheckCircle2 size={16} /> Message sent — I'll get back to you soon.
              </div>
            )}
            {result === "error" && (
              <div className="feedback-banner flex items-center gap-2 text-sm text-red-400 bg-[rgba(239,68,68,0.1)] border border-[rgba(239,68,68,0.3)] rounded-lg px-4 py-3">
                <XCircle size={16} /> Something went wrong — check EmailJS keys and try again.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
