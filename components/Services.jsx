"use client";

import { motion } from "framer-motion";
import { Globe, Boxes, Cpu, Wrench } from "lucide-react";
import { useLang } from "@/lib/translations";

const icons = [Globe, Cpu, Boxes, Wrench];

export default function Services() {
  const { t } = useLang();

  return (
    <section id="services" className="bs-section">
      <p className="bs-mono mb-4">{t.services.eyebrow}</p>
      <h2 className="bs-display text-3xl md:text-5xl font-bold mb-14 max-w-2xl">{t.services.title1} <span className="bs-amber">{t.services.title2}</span></h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {t.services.items.map((s, i) => {
          const Icon = icons[i];
          return (
            <motion.div key={s.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5, delay: i * 0.08 }} className="bs-slot p-8 rounded-sm">
              <Icon size={26} className="bs-amber mb-6" strokeWidth={1.5} />
              <h3 className="bs-display text-lg font-semibold mb-3">{s.title}</h3>
              <p className="text-[var(--steel)] leading-relaxed">{s.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}