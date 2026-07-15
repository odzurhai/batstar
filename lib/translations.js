"use client";

import { createContext, useContext, useState } from "react";

export const translations = {
  mn: {
    nav: { services: "Үйлчилгээ", case: "Төсөл", about: "Бидний тухай", contact: "Холбоо барих", cta: "Хамтран ажиллах" },
    hero: {
      eyebrow: "Улаанбаатар · 2026 оноос",
      title1: "Дэлхийн бараа,",
      title2: "монголын гудамжинд.",
      desc: "BatStar LLC нь олон улсын худалдаа эрхэлдэг монгол компани. Гадаад зах зээлээс бүтээгдэхүүн, технологи сонгож, Монголын хэрэглэгчид ойлгомжтой хэлбэрээр хүргэдэг.",
      btn1: "Хамтран ажиллах",
      btn2: "Бидний туршлага",
    },
    services: {
      eyebrow: "Үйлчилгээ",
      title1: "Барааг олоод зогсдоггүй —",
      title2: "ажиллуулж өгдөг.",
      items: [
        { title: "Импорт, экспорт", desc: "Гадаад ханган нийлүүлэгч сонгох, гэрээ хийх, ачаа тээвэр, гаалийн бүрдүүлэлтийг хариуцна." },
        { title: "Автомат худалдааны шийдэл", desc: "Vending machine нийлүүлэх, суурилуулах, төлбөрийн систем (QPay, картын уншигч) холбох." },
        { title: "Бүтээгдэхүүн нутагшуулалт", desc: "Гадаад брэндийг монгол зах зээлд тохируулах — хэл, сав баглаа, үнэ, зохицуулалт." },
        { title: "Засвар, дараах үйлчилгээ", desc: "Тоног төхөөрөмжийн техник үйлчилгээ, сэлбэг хангамж, дүүргэлтийн менежмент." },
      ],
    },
    case: {
      eyebrow: "Төсөл 01 · Нутагшуулалт",
      title1: "Perfume vending machine-ийг Монголд",
      highlight: "анх удаа",
      title2: "ажиллуулсан.",
      desc: "Гадаадад түгээмэл болсон үнэртний автомат худалдааны машиныг Улаанбаатар хотын нөхцөлд тохируулж нутагшуулсан. Тоног төхөөрөмж импортлох, дотоод төлбөрийн системд холбох, байршил сонгох, дүүргэлт болон техник үйлчилгээний мөчлөгийг бүрэн зохион байгуулсан.",
      facts: [
        { label: "Байршил", value: "Улаанбаатар" },
        { label: "Ажиллаж эхэлсэн", value: "2026" },
        { label: "Ангилал", value: "Үнэртэн" },
        { label: "Төлбөр", value: "QPay / Карт" },
      ],
    },
    about: {
      eyebrow: "Бидний тухай",
      title1: "Хоёр хүн, нэг зарчим:",
      title2: "ажилладаг зүйлийг л авчрах.",
      desc: "BatStar LLC нь 2026 онд Батзориг, Гэрэлт-Од нарын хамтран үүсгэн байгуулсан олон улсын худалдааны компани. Бид гадаад зах зээлээс зөвхөн бараа импортлохоос илүүтэй, тухайн бүтээгдэхүүн Монголын нөхцөлд бодитоор ажиллах эсэхийг эхлээд шалгадаг. Perfume vending machine-ийн төсөл яг ийм замаар бүтсэн.",
      founders: [
        { name: "Батзориг", role: "Хамтран үүсгэн байгуулагч", bio: "Худалдаа, ханган нийлүүлэлт, түншлэлийн харилцааг хариуцна." },
        { name: "Гэрэлт-Од", role: "Хамтран үүсгэн байгуулагч", bio: "Технологи, автомат систем, төлбөрийн интеграцийг хариуцна." },
      ],
    },
    contact: {
      eyebrow: "Холбоо барих",
      title1: "Хамтдаа ажиллах уу?",
      title2: "Холбогдоорой.",
      desc: "Автомат худалдааны машинаас гадна аливаа төрлийн худалдаа, түншлэл, бизнесийн хамтын ажиллагаанд бид үргэлж нээлттэй. Санал, хүсэлтээ бидэнтэй хуваалцаарай — ажлын өдөр 24 цагийн дотор хариу өгнө.",
      emailLabel: "Имэйл",
      phoneLabel: "Утас",
      addressLabel: "Хаяг",
      address: "Улаанбаатар, Монгол Улс, 14-р хороо, 18-31",
    },
    footer: { rights: "Бүх эрх хамгаалагдсан." },
  },

  en: {
    nav: { services: "Services", case: "Project", about: "About", contact: "Contact", cta: "Work with us" },
    hero: {
      eyebrow: "Ulaanbaatar · Since 2026",
      title1: "Global goods,",
      title2: "on Mongolian streets.",
      desc: "BatStar LLC is a Mongolian international trading company. We source products and technology from foreign markets and deliver them to Mongolian customers in an accessible way.",
      btn1: "Work with us",
      btn2: "Our experience",
    },
    services: {
      eyebrow: "Services",
      title1: "We don't just find products —",
      title2: "we make them work.",
      items: [
        { title: "Import & export", desc: "Sourcing foreign suppliers, contracting, freight, and customs clearance handled end to end." },
        { title: "Vending solutions", desc: "Supply, installation, and payment integration (QPay, card readers) for vending machines." },
        { title: "Product localization", desc: "Adapting foreign brands to the Mongolian market — language, packaging, pricing, compliance." },
        { title: "Service & maintenance", desc: "Equipment servicing, spare-part supply, and restocking management." },
      ],
    },
    case: {
      eyebrow: "Project 01 · Localization",
      title1: "The first perfume vending machine",
      highlight: "ever",
      title2: "operated in Mongolia.",
      desc: "We localized the perfume vending machine — common abroad — to the conditions of Ulaanbaatar. From importing the equipment and connecting it to local payment systems, to site selection, restocking, and the full maintenance cycle.",
      facts: [
        { label: "Location", value: "Ulaanbaatar" },
        { label: "Launched", value: "2026" },
        { label: "Category", value: "Perfume" },
        { label: "Payment", value: "QPay / Card" },
      ],
    },
    about: {
      eyebrow: "About us",
      title1: "Two people, one principle:",
      title2: "only bring what works.",
      desc: "BatStar LLC was founded in 2026 by Batzorig and Gerelt-Od as an international trading company. Rather than simply importing goods, we first test whether a product will genuinely work in Mongolian conditions. The perfume vending machine project came to life exactly this way.",
      founders: [
        { name: "Batzorig", role: "Co-founder", bio: "Leads trade, supply chain, and partner relations." },
        { name: "Gerelt-Od", role: "Co-founder", bio: "Leads technology, automation, and payment integration." },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title1: "Want to work together?",
      title2: "Get in touch.",
      desc: "Beyond vending machines, we're always open to trade, partnership, and business collaboration of any kind. Share your idea or proposal with us — we respond within 24 hours on business days.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      addressLabel: "Address",
      address: "Ulaanbaatar, Mongolia, 14th khoroo, 18-31",
    },
    footer: { rights: "All rights reserved." },
  },
};

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState("mn");
  const t = translations[lang];
  const toggle = () => setLang((prev) => (prev === "mn" ? "en" : "mn"));
  return (
    <LangContext.Provider value={{ lang, t, toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}