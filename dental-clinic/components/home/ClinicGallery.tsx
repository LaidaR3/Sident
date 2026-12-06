"use client";

import { useRef } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import { useLanguage } from "@/context/LanguageContext";

import "swiper/css";
import "swiper/css/autoplay";
import "./ClinicGallery.css";

const images = [
  "/images/img41.jpg",
  "/images/img21.jpg",
  "/images/img23.jpg",
  "/images/img8.jpg",
  "/images/img3.jpg",
  "/images/img17.jpg",
  "/images/img1.jpg",

  "/images/img10.jpg",
];

const translations = {
  sq: {
    eyebrow: "Galeria",
    title: "Pamje nga",
    highlight: "Sident",
    alt: "Sident Dental Clinic",
    previous: "Fotografia paraprake",
    next: "Fotografia e radhës",
  },

  en: {
    eyebrow: "Gallery",
    title: "Inside",
    highlight: "Sident",
    alt: "Sident Dental Clinic",
    previous: "Previous image",
    next: "Next image",
  },
};

export default function ClinicGallery() {
  const { language } = useLanguage();
  const text = translations[language];

  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="overflow-hidden bg-[#f7fbff] px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-7xl">

        {/* Section title */}
        <div className="mb-10 text-center md:mb-14">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.3em] text-[#87A5C0] md:text-xs md:tracking-[0.35em]">
            {text.eyebrow}
          </p>

          <h2 className="text-3xl font-light leading-tight text-slate-900 md:text-6xl">
            {text.title}{" "}
            <span className="text-[#052f5e]">
              {text.highlight}
            </span>
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative flex items-center gap-3 md:gap-6">

          {/* Previous button */}
          <button
            type="button"
            aria-label={text.previous}
            onClick={() => swiperRef.current?.slidePrev()}
            className="gallery-arrow"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          {/* Gallery images */}
          <div className="min-w-0 flex-1">
            <Swiper
              modules={[Autoplay]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;

                if (
                  window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                  ).matches
                ) {
                  swiper.autoplay.stop();
                }
              }}
              loop={true}
              speed={1000}
              slidesPerView={1}
              spaceBetween={16}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: false,
              }}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                  spaceBetween: 20,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 24,
                },
              }}
              className="sident-gallery"
            >
              {images.map((img, index) => (
                <SwiperSlide key={img}>
                  <div className="relative h-[320px] overflow-hidden rounded-[24px] bg-white md:h-[400px] md:rounded-[32px] lg:h-[440px]">
                    <Image
                      src={img}
                      alt={`${text.alt} - ${index + 1}`}
                      fill
                      sizes="(max-width: 639px) 80vw, (max-width: 1023px) 40vw, 30vw"
                      className={`object-cover transition-transform duration-700 hover:scale-105 ${
                        img === "/images/img41.jpg"
                          ? "object-bottom"
                          : "object-center"
                      }`}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Next button */}
          <button
            type="button"
            aria-label={text.next}
            onClick={() => swiperRef.current?.slideNext()}
            className="gallery-arrow"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>

        </div>
      </div>
    </section>
  );
}