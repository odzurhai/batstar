"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/translations";

export default function About() {
  const { t } = useLang();

  return (
    <section id="about" className="bs-section">
      <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-16">
        <div>
          <p className="bs-mono mb-4">{t.about.eyebrow}</p>
          <h2 className="bs-display text-3xl md:text-4xl font-bold leading-tight">{t.about.title1}<br /><span className="bs-amber">{t.about.title2}</span></h2>
        </div>
        <div>
          <p className="text-[var(--steel)] text-lg leading-relaxed mb-12">{t.about.desc}</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {t.about.founders.map((f, i) => (
              <motion.div key={f.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bs-slot rounded-sm p-7">
                <p className="bs-display text-lg font-semibold mb-1">{f.name}</p>
                <p className="bs-mono mb-4">{f.role}</p>
                <p className="text-[var(--steel)] text-sm leading-relaxed">{f.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}