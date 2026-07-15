"use client";

import { useLang } from "@/lib/translations";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="border-t border-[var(--line)]">
      <div className="max-w-[1180px] mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="bs-display font-extrabold">Bat<span className="bs-amber">Star</span> LLC</p>
        <p className="bs-mono !tracking-normal !normal-case">© {new Date().getFullYear()} BatStar LLC. {t.footer.rights}</p>
      </div>
    </footer>
  );
}