import { useState } from "react";
import SectionWrapper from "./SectionWrapper.jsx";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");

    // Connect EmailJS here:
    // emailjs.send(serviceId, templateId, form, publicKey)
    // For now, just simulate success.
    setTimeout(() => setStatus("sent"), 800);
  };

  return (
    <SectionWrapper id="contact" eyebrow="Contact" title="Let’s work together">
      <div className="grid gap-6 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            I am open to internship opportunities in Data Science, Machine
            Learning, AI, and full-stack web development. Reach out for
            collaborations, roles, or projects.
          </p>
          <div className="mt-4 space-y-1 text-sm">
            <p>
              <span className="font-medium text-slate-800 dark:text-slate-100">
                Email:{" "}
              </span>
              <a
                href="mailto:santu814freedom@gmail.com"
                className="text-primary-600 hover:underline dark:text-primary-400"
              >
                santu814freedom@gmail.com
              </a>
            </p>
            <p>
              <span className="font-medium text-slate-800 dark:text-slate-100">
                LinkedIn:{" "}
              </span>
              <a
                href="https://www.linkedin.com/in/santosh-badiger-805317371"
                target="_blank"
                rel="noreferrer"
                className="text-primary-600 hover:underline dark:text-primary-400"
              >
                linkedin.com/in/santosh-badiger-805317371
              </a>
            </p>
            <p>
              <span className="font-medium text-slate-800 dark:text-slate-100">
                GitHub:{" "}
              </span>
              <a
                href="https://github.com/santu1000"
                target="_blank"
                rel="noreferrer"
                className="text-primary-600 hover:underline dark:text-primary-400"
              >
                github.com/santu1000
              </a>
            </p>
          </div>
        </div>

        <form
          className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900"
          onSubmit={handleSubmit}
        >
          <div className="grid gap-3 text-xs">
            <div>
              <label className="mb-1 block font-medium text-slate-600 dark:text-slate-300">
                Name
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-900"
                placeholder="Your name"
                required
              />
            </div>
            <div>
              <label className="mb-1 block font-medium text-slate-600 dark:text-slate-300">
                Email
              </label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-900"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="mb-1 block font-medium text-slate-600 dark:text-slate-300">
                Message
              </label>
              <textarea
                name="message"
                rows={3}
                value={form.message}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-900"
                placeholder="Tell me about the opportunity..."
                required
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-1 inline-flex items-center justify-center rounded-full bg-primary-600 px-4 py-2 text-xs font-semibold text-white shadow-soft hover:bg-primary-700 disabled:opacity-70"
            >
              {status === "idle" && "Send message"}
              {status === "sending" && "Sending..."}
              {status === "sent" && "Sent ✔"}
            </button>
            {status === "sent" && (
              <p className="text-[11px] text-emerald-500 mt-1">
                Message marked as sent (demo). Connect EmailJS to make it live.
              </p>
            )}
          </div>
        </form>
      </div>
    </SectionWrapper>
  );
}
