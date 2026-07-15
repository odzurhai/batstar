"use client";

import { Mail, Phone, MessageCircle, MapPin } from "lucide-react";
import { useLang } from "@/lib/translations";

const EMAIL = "partners@batstar.llc";
const PHONE1 = "+976 9643 4302";
const PHONE2 = "+976 9516 9301";
const WHATSAPP = "+976 9643 4302";

export default function Contact() {
  const { t } = useLang();

  return (
    <section id="contact" className="bs-section">
      <div className="grid lg:grid-cols-2 gap-14 items-start">
        <div>
          <p className="bs-mono mb-4">{t.contact.eyebrow}</p>
          <h2 className="bs-display text-3xl md:text-5xl font-bold mb-6">{t.contact.title1}<br /><span className="bs-amber">{t.contact.title2}</span></h2>
          <p className="text-[var(--steel)] text-lg leading-relaxed max-w-md">{t.contact.desc}</p>
        </div>
        <div className="space-y-px bg-[var(--line)]">
          <a href={`mailto:${EMAIL}`} className="flex items-center gap-5 bg-[var(--ink)] p-7 hover:bg-[var(--plum)] transition">
            <Mail size={22} className="bs-amber shrink-0" strokeWidth={1.5} />
            <span>
              <span className="bs-mono block mb-1">{t.contact.emailLabel}</span>
              <span className="text-lg">{EMAIL}</span>
            </span>
          </a>
          <div className="flex items-center gap-5 bg-[var(--ink)] p-7">
            <Phone size={22} className="bs-amber shrink-0" strokeWidth={1.5} />
            <span>
              <span className="bs-mono block mb-1">{t.contact.phoneLabel}</span>
              <a href={`tel:${PHONE1.replace(/\s/g, "")}`} className="text-lg hover:text-[var(--gold-soft)] transition">{PHONE1}</a>
              <span className="text-lg text-[var(--steel)] mx-2">·</span>
              <a href={`tel:${PHONE2.replace(/\s/g, "")}`} className="text-lg hover:text-[var(--gold-soft)] transition">{PHONE2}</a>
            </span>
          </div>
          <a href={`https://wa.me/${WHATSAPP.replace(/[\s+]/g, "")}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 bg-[var(--ink)] p-7 hover:bg-[var(--plum)] transition">
            <MessageCircle size={22} className="bs-amber shrink-0" strokeWidth={1.5} />
            <span>
              <span className="bs-mono block mb-1">WhatsApp</span>
              <span className="text-lg">{WHATSAPP}</span>
            </span>
          </a>
          <div className="flex items-center gap-5 bg-[var(--ink)] p-7">
            <MapPin size={22} className="bs-amber shrink-0" strokeWidth={1.5} />
            <span>
              <span className="bs-mono block mb-1">{t.contact.addressLabel}</span>
              <span className="text-lg">{t.contact.address}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}