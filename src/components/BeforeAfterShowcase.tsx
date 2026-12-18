"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeftRight, Sparkles, Check, Plus } from "lucide-react";

interface TransformationItem {
  id: string;
  label: string;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  comboId: string;
  comboName: string;
  comboPrice: number;
  tags: string[];
}

const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: "fade-beard",
    label: "Haircut & Beard",
    title: "Sharp Skin Fade & Beard Sculpt",
    description:
      "From overgrown and untrimmed to a crisp, razor-sharp skin fade and clean beard line-up.",
    beforeImage: "/images/fade-before.jpg",
    afterImage: "/images/fade-after.jpg",
    comboId: "simple-groom-combo",
    comboName: "Simple Groom Combo",
    comboPrice: 20,
    tags: ["Hair Cut", "Beard Trim", "Sharp Line-Up"],
  },
  {
    id: "facial-detan",
    label: "Facial & De-Tan",
    title: "De-Tan & Radiance Refresh",
    description:
      "Wash away Dubai sun-tan and fatigue with our deep-cleanse face clean up and brightening de-tan.",
    beforeImage: "/images/glow-before.jpg",
    afterImage: "/images/glow-after.jpg",
    comboId: "face-refresh-combo",
    comboName: "Face Refresh Combo",
    comboPrice: 30,
    tags: ["Face Clean Up", "De-Tan (Face)", "Fresh Glow"],
  },
];

interface BeforeAfterShowcaseProps {
  selectedIds: string[];
  onToggleCombo: (id: string) => void;
}

export default function BeforeAfterShowcase({
  selectedIds,
  onToggleCombo,
}: BeforeAfterShowcaseProps) {
  const [activeId, setActiveId] = useState<string>(TRANSFORMATIONS[0].id);
  const [position, setPosition] = useState<number>(52);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);

  const activeItem =
    TRANSFORMATIONS.find((t) => t.id === activeId) ?? TRANSFORMATIONS[0];
  const isAdded = selectedIds.includes(activeItem.comboId);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(5, Math.min(95, Math.round(pct))));
  };

  return (
    <section
      id="transformations"
      className="border-b border-[#d4af37]/15 bg-[#0b0a08] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left Info & Filter Controls */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#15120e] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f3d778]">
              <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
              <span>Real Grooming Transformations</span>
            </div>

            <h2 className="font-serif-display mt-4 text-4xl font-bold text-white sm:text-5xl">
              Before &amp; <span className="gold-gradient-text">After</span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#bfb7a8] sm:text-base">
              Slide left or right to compare the transformation. Switch styles
              below to preview our signature grooming results.
            </p>

            {/* Style Filter Tabs */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {TRANSFORMATIONS.map((item) => {
                const active = item.id === activeItem.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveId(item.id);
                      setPosition(52);
                    }}
                    className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                      active
                        ? "gold-gradient-bg text-[#0a0908]"
                        : "border border-[#d4af37]/30 bg-[#14110d] text-[#cfc8ba] hover:border-[#d4af37]/60"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Active Transformation Card */}
            <div className="mt-6 rounded-2xl border border-[#d4af37]/25 bg-[#13110e] p-5">
              <h3 className="font-serif-display text-2xl font-bold text-[#f3d778]">
                {activeItem.title}
              </h3>
              <p className="mt-2 text-sm text-[#cfc8ba]">
                {activeItem.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {activeItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#d4af37]/20 bg-[#0b0a08] px-3 py-1 text-[11px] font-medium text-[#d6cfc2]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#d4af37]/15 pt-4">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#a89f8d]">
                    Recommended
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {activeItem.comboName}{" "}
                    <span className="text-[#f3d778]">
                      · AED {activeItem.comboPrice}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleCombo(activeItem.comboId)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                    isAdded
                      ? "bg-[#f3d778] text-[#0a0908]"
                      : "border border-[#d4af37]/50 text-[#f3d778] hover:bg-[#d4af37] hover:text-[#0a0908]"
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" />
                      <span>Book Look</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Interactive Split Slider */}
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                isDraggingRef.current = true;
                (e.currentTarget as HTMLDivElement).setPointerCapture(
                  e.pointerId
                );
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!isDraggingRef.current) return;
                updateFromClientX(e.clientX);
              }}
              onPointerUp={() => {
                isDraggingRef.current = false;
              }}
              onPointerCancel={() => {
                isDraggingRef.current = false;
              }}
              className="relative mx-auto aspect-[4/5] w-full max-w-md cursor-ew-resize select-none overflow-hidden rounded-3xl border border-[#d4af37]/35 bg-[#12100d] shadow-[0_20px_60px_rgba(0,0,0,0.65)] touch-none"
            >
              {/* After Image (Base) */}
              <Image
                src={activeItem.afterImage}
                alt={`${activeItem.title} - After`}
                fill
                className="pointer-events-none object-cover"
              />

              {/* Before Image (Clipped) */}
              <div
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <Image
                  src={activeItem.beforeImage}
                  alt={`${activeItem.title} - Before`}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Labels */}
              <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/20 bg-black/70 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur-sm">
                Before
              </span>
              <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-[#d4af37]/50 bg-[#0a0908]/80 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#f3d778] backdrop-blur-sm">
                After
              </span>

              {/* Divider Line & Handle */}
              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#f3d778] shadow-[0_0_15px_rgba(212,175,55,0.9)]"
                style={{ left: `${position}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#0a0908] bg-[#f3d778] text-[#0a0908] shadow-xl">
                  <ArrowLeftRight className="h-5 w-5" />
                </div>
              </div>

              {/* Accessible Range Slider Overlay */}
              <input
                type="range"
                min={5}
                max={95}
                value={position}
                onChange={(e) => setPosition(Number(e.target.value))}
                aria-label="Compare before and after grooming transformation"
                className="sr-only"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
