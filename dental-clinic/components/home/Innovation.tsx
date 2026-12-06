"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import "./Innovation.css";

const translations = {
  sq: {
    eyebrow: "Risi në Sident",
    title: "Teknologjia e së ardhmes,",
    titleHighlight: "sot në Sident.",
    device: "SHINING 3D Aoralscan Elite",
    paragraphOne:
      "Sident Dental Clinic vazhdon të investojë në teknologjinë bashkëkohore, duke pasuruar klinikën me skanerin intraoral dhe fotogrametrik Aoralscan Elite.",
    paragraphTwo:
      "Kjo teknologji mundëson skanim digjital me precizitet të lartë, planifikim të avancuar të trajtimeve dhe një përvojë më të rehatshme për pacientët.",
    benefits: [
      "Skanim intraoral digjital 3D",
      "Precizitet i lartë në implantologji",
      "Komoditet më i madh për pacientët",
      "Planifikim digjital i trajtimeve",
    ],
    date: "26 Nëntor 2026",
  },

  en: {
    eyebrow: "Innovation at Sident",
    title: "The technology of tomorrow,",
    titleHighlight: "today at Sident.",
    device: "SHINING 3D Aoralscan Elite",
    paragraphOne:
      "Sident Dental Clinic continues to invest in modern technology by introducing the Aoralscan Elite intraoral and photogrammetry scanner.",
    paragraphTwo:
      "This technology enables high-precision digital scanning, advanced treatment planning, and a more comfortable experience for our patients.",
    benefits: [
      "Digital 3D intraoral scanning",
      "High precision in implant dentistry",
      "Enhanced patient comfort",
      "Digital treatment planning",
    ],
    date: "November 26, 2026",
  },
};

export default function Innovation() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const { language } = useLanguage();
  const text = translations[language];

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#f8fafc] px-5 py-16 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-14 md:grid-cols-[1.05fr_0.95fr] md:gap-16">

          {/* Text Content */}
          <div
            className={`innovation-slide-left ${
              isVisible ? "innovation-visible" : ""
            }`}
          >
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-[#87A5C0] md:text-xs md:tracking-[0.35em]">
              {text.eyebrow}
            </p>

            <h2 className="text-3xl font-light leading-tight text-slate-900 md:text-6xl">
              {text.title}
              <br />
              <span className="text-[#052f5e]">
                {text.titleHighlight}
              </span>
            </h2>

            <h3 className="mt-6 text-lg font-semibold text-[#052f5e] md:text-xl">
              {text.device}
            </h3>

            <p className="mt-5 text-sm leading-7 text-slate-600 md:mt-6 md:text-base md:leading-8">
              {text.paragraphOne}
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-600 md:mt-5 md:text-base md:leading-8">
              {text.paragraphTwo}
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 md:mt-8">
              {text.benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition md:hover:-translate-y-1 md:hover:shadow-lg"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#052f5e]/10 text-sm text-[#052f5e]">
                    ✓
                  </span>

                  <span className="text-sm font-medium leading-6 text-[#052f5e]">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs text-slate-400">
              {text.date}
            </p>
          </div>

          {/* Image */}
          <div
            className={`innovation-slide-right ${
              isVisible ? "innovation-visible" : ""
            }`}
          >
            <div className="relative overflow-hidden rounded-[28px] md:rounded-[36px]">
              <Image
                src="/images/img40.jpg"
                alt="SHINING 3D Aoralscan Elite at Sident Dental Clinic"
                width={800}
                height={1000}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}