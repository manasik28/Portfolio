import { useState } from "react";
import emailjs from "@emailjs/browser";

// Get these 3 values free at https://www.emailjs.com
// (create an Email Service + an Email Template in their dashboard)
const SERVICE_ID = "YOUR_SERVICE_ID";
const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const PUBLIC_KEY = "YOUR_PUBLIC_KEY";

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null); // null | "success" | "error"

  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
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
    <section id="contact" className="max-w-4xl mx-auto p-10">
      <h2 className="text-3xl font-bold mb-6">Contact</h2>
      <form onSubmit={handleSubmit} className="border border-border rounded-lg p-6 space-y-4 max-w-md">
        <input name="user_name" required placeholder="Name" className="w-full border border-border rounded px-3 py-2 text-sm" />
        <input name="user_email" type="email" required placeholder="Email" className="w-full border border-border rounded px-3 py-2 text-sm" />
        <textarea name="message" required placeholder="Message" rows={4} className="w-full border border-border rounded px-3 py-2 text-sm" />
        <button disabled={sending} className="px-4 py-2 bg-accent text-white rounded text-sm disabled:opacity-50">
          {sending ? "Sending…" : "Send"}
        </button>
        {result === "success" && <p className="text-sm text-green-600">Message sent.</p>}
        {result === "error" && <p className="text-sm text-red-600">Failed — check your EmailJS keys.</p>}
      </form>
    </section>
  );
}
