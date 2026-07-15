"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLang } from "@/lib/translations";

export default function Navbar() {
  const { t, lang, toggle } = useLang();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#services", label: t.nav.services },
    { href: "#case", label: t.nav.case },
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[var(--ink)]/80 border-b border-[var(--line)]">
      <nav className="max-w-[1180px] mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="bs-display text-lg font-extrabold">Bat<span className="bs-amber">Star</span></a>
        <ul className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-[var(--steel)] hover:text-[var(--glass)] transition">{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="hidden md:flex items-center gap-4">
          <button onClick={toggle} className="bs-mono border border-[var(--line)] rounded-sm px-3 py-1.5 hover:border-[var(--amber)] transition">{lang === "mn" ? "EN" : "МН"}</button>
          <a href="#contact" className="bs-btn !py-2.5 !px-5 text-sm">{t.nav.cta}</a>
        </div>
        <div className="md:hidden flex items-center gap-3">
          <button onClick={toggle} className="bs-mono border border-[var(--line)] rounded-sm px-3 py-1.5">{lang === "mn" ? "EN" : "МН"}</button>
          <button onClick={() => setOpen(!open)} className="p-2" aria-label="Menu">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="md:hidden border-t border-[var(--line)] px-6 py-4 space-y-4">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block text-[var(--steel)]">{l.label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}