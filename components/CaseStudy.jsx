"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/translations";

export default function CaseStudy() {
  const { t } = useLang();

  return (
    <section id="case" className="bs-section">
      <div className="bs-slot rounded-sm p-8 md:p-14">
        <p className="bs-mono mb-4">{t.case.eyebrow}</p>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="bs-display text-3xl md:text-5xl font-bold mb-7 max-w-3xl">{t.case.title1} <span className="bs-amber">{t.case.highlight}</span> {t.case.title2}</motion.h2>
        <p className="text-[var(--steel)] text-lg leading-relaxed max-w-2xl mb-12">{t.case.desc}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--line)]">
          {t.case.facts.map((f) => (
            <div key={f.label} className="bg-[var(--ink)] p-6">
              <p className="bs-mono mb-2">{f.label}</p>
              <p className="bs-display text-xl font-semibold">{f.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}