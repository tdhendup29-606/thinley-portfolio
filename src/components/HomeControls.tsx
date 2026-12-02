"use client";

import { useState, type FormEvent } from "react";
import { Mail, Menu, X } from "lucide-react";

const contactEmail = "12230057.gcit@rub.edu.bt";
const contactFieldClass =
  "w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none focus:border-[#9C83EE] focus:ring-1 focus:ring-[#9C83EE]";

function openContactEmail(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const fields = new FormData(event.currentTarget);
  const name = String(fields.get("name")).trim();
  const email = String(fields.get("email")).trim();
  const message = String(fields.get("message")).trim().replace(/\r?\n/g, "\r\n");
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\r\nEmail: ${email}\r\n\r\n${message}`);

  window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
}

const navigationItems = [
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export function HomeNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="hidden md:flex items-center justify-between px-6 md:px-16 py-7 max-w-7xl mx-auto">
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden text-white"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#09090b] border-t border-zinc-800 px-6 py-6 flex flex-col gap-6">
          {navigationItems.map(({ name, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-zinc-300 hover:text-[#9C83EE] transition"
            >
              {name}
            </a>
          ))}
        </div>
      )}

      <h1 className="text-lg font-semibold tracking-tight">
        TD<span className="text-[#9C83EE]">.</span>
      </h1>

      <div className="flex gap-6 text-sm text-zinc-400">
        {navigationItems.map(({ name, href }) => (
          <a key={href} href={href} className="hover:text-[#9C83EE] transition">
            {name}
          </a>
        ))}
      </div>
    </nav>
  );
}

export function ContactForm() {
  return (
    <form aria-label="Contact me" onSubmit={openContactEmail} className="space-y-5">
      <label className="block space-y-2">
        <span className="block text-sm font-medium">Name</span>
        <input className={contactFieldClass} name="name" autoComplete="name" required />
      </label>

      <label className="block space-y-2">
        <span className="block text-sm font-medium">Email</span>
        <input className={contactFieldClass} name="email" type="email" autoComplete="email" required />
      </label>

      <label className="block space-y-2">
        <span className="block text-sm font-medium">Message</span>
        <textarea className={contactFieldClass} name="message" rows={5} required />
      </label>

      <button
        type="submit"
        aria-describedby="contact-help"
        className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-[#9C83EE]"
      >
        <Mail size={17} aria-hidden />
        Open email draft
      </button>
      <p id="contact-help" className="text-sm text-zinc-400">
        Send the draft from your email app, or email{" "}
        <a href={`mailto:${contactEmail}`} className="text-[#9C83EE] underline underline-offset-4">
          {contactEmail}
        </a>{" "}
        directly.
      </p>
    </form>
  );
}
