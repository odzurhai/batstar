"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/translations";

export default function Hero() {
  const { t } = useLang();

  return (
    <section className="bs-section !pt-24 grid lg:grid-cols-[1.05fr_0.95fr] gap-16 items-center">
      <div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} className="bs-mono mb-6">{t.hero.eyebrow}</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="bs-display text-4xl md:text-6xl font-extrabold mb-7">{t.hero.title1}<br /><span className="bs-amber">{t.hero.title2}</span></motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }} className="text-[var(--steel)] text-lg leading-relaxed max-w-lg mb-10">{t.hero.desc}</motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.4 }} className="flex flex-wrap gap-4">
          <a href="#contact" className="bs-btn">{t.hero.btn1}</a>
          <a href="#case" className="bs-btn-ghost">{t.hero.btn2}</a>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
        <div className="relative rounded-xl overflow-hidden border border-[rgba(212,175,55,0.25)] shadow-2xl">
          <img src="/vending.png" alt="BatStar perfume vending machine" className="w-full h-auto object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)] via-transparent to-transparent opacity-60" />
          <div className="absolute bottom-4 left-4 bs-mono !text-[0.65rem] bg-[var(--ink)]/70 px-3 py-1.5 rounded-sm backdrop-blur">BatStar · Unit 01</div>
        </div>
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-12 blur-2xl bg-[var(--gold)]/20 rounded-full" />
      </motion.div>
    </section>
  );
}