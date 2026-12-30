"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  X,
} from "lucide-react";
import { PRODUCTS, type ProductItem } from "@/data/products";
import { ProductQuickViewModal } from "./ProductQuickViewModal";
import type { TdsRequestPayload } from "./ProductCatalog";

interface HeroSlide {
  id: string;
  productId: string;
  brand: string;
  title: string;
  ariaTitle: string;
  description: string;
  photo: string;
  poster: string;
  mobilePortrait?: string;
  theme: "dark" | "light";
  backdropColor: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "brooklyn",
    productId: "montolit-f1-brooklyn",
    brand: "Brevetti Montolit",
    title: "Montolit F1 Brooklyn",
    ariaTitle: "Show Montolit F1 Brooklyn",
    description:
      "Brevetti Montolit F1 Brooklyn 2.2 kW electric wet bridge tile cutter. 100% Made in Italy.",
    photo: "/images/hero-slider/brooklyn.webp",
    poster: "/images/hero-slider/brooklyn-poster.webp",
    theme: "dark",
    backdropColor: "#06060a",
  },
  {
    id: "grinder",
    productId: "bihui-ag1200-grinder",
    brand: "BIHUI",
    title: "BIHUI Mini Angle Grinder",
    ariaTitle: "Show BIHUI Mini Angle Grinder",
    description:
      "BIHUI 50 mm compact angle grinder for tight cutouts and detail polishing.",
    photo: "/images/hero-slider/grinder.webp",
    poster: "/images/hero-slider/grinder-poster.webp",
    theme: "dark",
    backdropColor: "#050a10",
  },
  {
    id: "italica",
    productId: "montolit-power5-atlas",
    brand: "Brevetti Montolit",
    title: "MasterPiuma P5 Italica",
    ariaTitle: "Show Montolit MasterPiuma P5 Italica",
    description:
      "Montolit MasterPiuma Power 5 Serie Italica celebrating 80 years of precision tile cutting.",
    photo: "/images/hero-slider/italica.webp",
    poster: "/images/hero-slider/italica-poster.webp",
    theme: "dark",
    backdropColor: "#030711",
  },
  {
    id: "lffb",
    productId: "bihui-lffb-work-stand",
    brand: "BIHUI",
    title: "Folding Work Stand Table 2.0",
    ariaTitle: "Show BIHUI Folding Work Stand Table 2.0",
    description:
      "BIHUI LFFB Folding Work Stand Table 2.0. Folds in seconds with 40 mm height adjustment and double casters.",
    photo: "/images/hero-slider/lffb.webp",
    poster: "/images/hero-slider/lffb-poster.webp",
    mobilePortrait: "/images/hero-slider/lffb-original.webp",
    theme: "light",
    backdropColor: "#e4e6e8",
  },
];

const SLIDE_DURATION_MS = 7000;

interface HeroProps {
  onRequestTds?: (payload: TdsRequestPayload) => void;
  onThemeChange?: (theme: "dark" | "light") => void;
}

export function Hero({ onRequestTds, onThemeChange }: HeroProps) {
  const prefersReduced = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [progress, setProgress] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(
    null
  );
  const [isVisible, setIsVisible] = useState(true);

  const sectionRef = useRef<HTMLElement>(null);
  const elapsedRef = useRef(0);
  const lastTickRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const activeSlide = HERO_SLIDES[selected];
  const isLight = activeSlide.theme === "light";
  const effectiveAutoplay = autoplay && !prefersReduced && !hovered;

  useEffect(() => {
    if (onThemeChange) onThemeChange(activeSlide.theme);
  }, [activeSlide.theme, onThemeChange]);

  const goToSlide = useCallback((nextIndex: number) => {
    elapsedRef.current = 0;
    setProgress(0.05);
    setSelected((nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const handleOpenSlideProduct = useCallback(() => {
    const product = PRODUCTS.find((p) => p.id === activeSlide.productId);
    if (product) setQuickViewProduct(product);
  }, [activeSlide.productId]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => setIsVisible(entries[0]?.isIntersecting ?? true),
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!effectiveAutoplay) return;
    lastTickRef.current = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const dt = now - lastTickRef.current;
      lastTickRef.current = now;
      if (document.hidden || !isVisible || quickViewProduct) return;
      elapsedRef.current += Math.min(dt, 250);
      if (elapsedRef.current >= SLIDE_DURATION_MS) {
        elapsedRef.current = 0;
        setSelected((prev) => (prev + 1) % HERO_SLIDES.length);
        setProgress(0.05);
      } else {
        setProgress(Math.max(0.05, elapsedRef.current / SLIDE_DURATION_MS));
      }
    }, 35);
    return () => window.clearInterval(timer);
  }, [effectiveAutoplay, isVisible, quickViewProduct]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (quickViewProduct) return;
      if (e.key === "Escape" && expanded) {
        setExpanded(false);
        return;
      }
      if (!isVisible) return;
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA" ||
        document.activeElement?.tagName === "SELECT"
      ) {
        return;
      }
      if (e.key === "ArrowRight") goToSlide(selected + 1);
      if (e.key === "ArrowLeft") goToSlide(selected - 1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [expanded, goToSlide, isVisible, quickViewProduct, selected]);

  useEffect(() => {
    if (!expanded) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [expanded]);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    } else {
      touchStartRef.current = null;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const end = e.changedTouches[0];
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > 1.3 * Math.abs(dy)) {
      goToSlide(selected + (dx < 0 ? 1 : -1));
    }
  };

  return (
    <section
      ref={sectionRef}
      id="showcase"
      aria-label="Featured products showcase"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`${
        expanded
          ? "fixed inset-0 z-[60] h-dvh w-screen"
          : "relative w-full h-[100svh] min-h-[580px] max-h-[960px]"
      } isolate overflow-hidden touch-pan-y select-none transition-colors duration-500 ${
        isLight ? "bg-[#e4e6e8] text-[#0C0C0D]" : "bg-[#07080B] text-white"
      }`}
    >
      {/* Background & Poster Artwork Layer */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === selected;
          const slideIsLight = slide.theme === "light";
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              style={{ backgroundColor: slide.backdropColor }}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              {/* Atmospheric Blurred Backdrop */}
              <Image
                src={slide.photo}
                alt=""
                fill
                priority={idx === 0}
                sizes="100vw"
                className="scale-110 object-cover opacity-55 blur-xl"
              />

              {/* Centered Widescreen Poster — clears fixed glassy header */}
              <div
                style={{
                  maskImage:
                    "linear-gradient(90deg, transparent 0%, black 4%, black 96%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(90deg, transparent 0%, black 4%, black 96%, transparent 100%)",
                }}
                className={`absolute inset-x-0 top-[76px] bottom-[112px] items-center justify-center sm:top-[84px] sm:bottom-[104px] md:flex ${
                  slide.mobilePortrait ? "hidden" : "flex"
                }`}
              >
                <div
                  style={{
                    maskImage:
                      "linear-gradient(180deg, transparent 0%, black 5%, black 91%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(180deg, transparent 0%, black 5%, black 91%, transparent 100%)",
                  }}
                  className="relative h-full w-full px-4 md:px-12 lg:px-16"
                >
                  <Image
                    src={slide.poster}
                    alt=""
                    fill
                    priority={idx === 0}
                    sizes="100vw"
                    className="object-contain object-center"
                  />
                </div>
              </div>

              {/* Dedicated Portrait Mobile Art for LFFB */}
              {slide.mobilePortrait && (
                <div
                  style={{
                    maskImage:
                      "linear-gradient(180deg, transparent 0%, black 4%, black 92%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(180deg, transparent 0%, black 4%, black 92%, transparent 100%)",
                  }}
                  className="absolute inset-x-0 top-[74px] bottom-[112px] flex items-center justify-center md:hidden"
                >
                  <div className="relative h-full w-full px-4">
                    <Image
                      src={slide.mobilePortrait}
                      alt=""
                      fill
                      sizes="100vw"
                      className="object-contain object-center"
                    />
                  </div>
                </div>
              )}

              {/* Bottom Scrim for Control Legibility */}
              <div
                className="absolute inset-0"
                style={{
                  background: slideIsLight
                    ? "linear-gradient(0deg, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.66) 18%, rgba(255,255,255,0) 40%)"
                    : "linear-gradient(0deg, rgba(4,5,8,0.92) 0%, rgba(4,5,8,0.45) 22%, rgba(4,5,8,0) 48%)",
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Screen-Reader Live Region */}
      <p
        className="sr-only"
        aria-live={effectiveAutoplay ? "off" : "polite"}
        aria-atomic="true"
      >
        {activeSlide.description}
      </p>

      {/* Full-Width Bottom Showcase Bar */}
      <div className="relative flex h-full w-full items-end px-6 pb-6 sm:pb-8 md:px-12 lg:px-16 lg:pb-10">
        <div className="grid w-full grid-cols-[auto_1fr] items-center gap-x-3 gap-y-3 md:flex md:items-center md:gap-6 lg:gap-8">
          {/* Primary Orange CTA */}
          <button
            type="button"
            onClick={handleOpenSlideProduct}
            aria-label={`Find out more about ${activeSlide.brand} ${activeSlide.title}`}
            className="col-start-1 row-start-1 justify-self-start rounded-[4px] bg-[#F28C28] px-5 py-3 text-sm font-semibold tracking-[-0.01em] text-[#0C0C0D] transition-[background-color,transform] duration-200 hover:bg-[#FFA33C] active:scale-[0.97] cursor-pointer sm:px-6 sm:text-base whitespace-nowrap"
          >
            Find out more
          </button>

          {/* Clean Readable Tagline */}
          {!expanded && (
            <h1 className="font-heading col-start-2 row-start-1 justify-self-end w-full text-right text-[16px] font-semibold leading-[1.15] tracking-[-0.02em] [text-wrap:balance] sm:text-xl md:w-auto md:text-left lg:text-[26px] xl:text-[30px]">
              From first cut to final finish.
            </h1>
          )}

          {/* Controls Group: Prev / Next / Progress Tracks / Play-Pause */}
          <div className="col-span-2 col-start-1 row-start-2 justify-self-start flex items-center gap-2 md:ml-auto md:gap-2.5">
            <button
              type="button"
              onClick={() => goToSlide(selected - 1)}
              aria-label="Previous slide"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer sm:h-11 sm:w-11 ${
                isLight
                  ? "border-black/35 text-[#0C0C0D] hover:bg-black/10"
                  : "border-white/45 text-white hover:bg-white/15"
              }`}
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={() => goToSlide(selected + 1)}
              aria-label="Next slide"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer sm:h-11 sm:w-11 ${
                isLight
                  ? "border-black/35 text-[#0C0C0D] hover:bg-black/10"
                  : "border-white/45 text-white hover:bg-white/15"
              }`}
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2} />
            </button>

            {/* Progress Track Bars */}
            <div
              className="ml-1.5 flex items-center gap-1.5 sm:ml-3 sm:gap-2"
              aria-label="Choose a slide"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isCurrent = idx === selected;
                const fillScale = isCurrent
                  ? autoplay && !prefersReduced
                    ? progress
                    : 1
                  : 0;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={slide.ariaTitle}
                    aria-current={isCurrent ? "true" : undefined}
                    onClick={() => goToSlide(idx)}
                    className="group flex h-9 w-7 items-center cursor-pointer sm:w-10 lg:w-14"
                  >
                    <span
                      className={`relative block h-[3px] w-full overflow-hidden rounded-full transition-[height] duration-150 group-hover:h-[5px] ${
                        isCurrent
                          ? "bg-[#F28C28]/35"
                          : isLight
                            ? "bg-black/30"
                            : "bg-white/40"
                      }`}
                    >
                      <span
                        className="absolute inset-0 origin-left bg-[#F28C28]"
                        style={{
                          transform: `scaleX(${fillScale})`,
                        }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Pause / Play Autoplay */}
            <button
              type="button"
              onClick={() => setAutoplay((prev) => !prev)}
              aria-label={
                autoplay && !prefersReduced
                  ? "Pause slideshow"
                  : "Play slideshow"
              }
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors cursor-pointer sm:h-11 sm:w-11 ${
                isLight ? "hover:bg-black/10" : "hover:bg-white/15"
              }`}
            >
              {autoplay && !prefersReduced ? (
                <Pause className="h-4 w-4" strokeWidth={2.3} />
              ) : (
                <Play className="h-4 w-4 fill-current" strokeWidth={2} />
              )}
            </button>
          </div>

          {/* Fullscreen Expand / Close Toggle */}
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={
              expanded ? "Exit full screen" : "View full-screen slideshow"
            }
            title={expanded ? "Exit full screen" : "Full screen"}
            className={`col-start-2 row-start-2 justify-self-end inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors cursor-pointer sm:h-11 sm:w-11 ${
              isLight ? "hover:bg-black/10" : "hover:bg-white/15"
            }`}
          >
            {expanded ? (
              <X className="h-5 w-5" strokeWidth={2} />
            ) : (
              <Maximize2 className="h-5 w-5" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {/* Direct Quick-View Modal for Featured Hero Slide */}
      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onRequestTds={(item) => {
          setQuickViewProduct(null);
          if (onRequestTds) {
            onRequestTds({
              category: item.category,
              productName: item.name,
              modelCode: item.variants?.[0]?.code ?? item.modelCode,
            });
          }
        }}
      />
    </section>
  );
}
