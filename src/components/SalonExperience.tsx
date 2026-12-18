"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  Scissors,
  Sparkles,
  MapPin,
  Phone,
  MessageCircle,
  Instagram,
  Check,
  Plus,
  ShoppingBag,
  X,
  ExternalLink,
  Award,
  Clock,
  Menu,
  Search,
  RotateCcw,
} from "lucide-react";
import BeforeAfterShowcase from "@/components/BeforeAfterShowcase";
import {
  SALON_INFO,
  SERVICES,
  COMBO_PACKAGES,
  ADDITIONAL_SERVICES,
} from "@/data/salonData";

type CategoryFilter = "all" | "hair-beard" | "facial-skin" | "spa-relax";

interface SelectableItem {
  id: string;
  name: string;
  price: number;
  kind: "Service" | "Combo" | "Add-on";
}

export default function SalonExperience() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [priceFilter, setPriceFilter] = useState<"all" | "under-20" | "popular">("all");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [preferredTime, setPreferredTime] = useState("");

  const allItems: SelectableItem[] = useMemo(
    () => [
      ...SERVICES.map((s) => ({
        id: s.id,
        name: s.name,
        price: s.price,
        kind: "Service" as const,
      })),
      ...COMBO_PACKAGES.map((c) => ({
        id: c.id,
        name: c.name,
        price: c.price,
        kind: "Combo" as const,
      })),
      ...ADDITIONAL_SERVICES.map((a) => ({
        id: a.id,
        name: a.name,
        price: a.price,
        kind: "Add-on" as const,
      })),
    ],
    []
  );

  const selectedItems = useMemo(
    () => allItems.filter((item) => selectedIds.includes(item.id)),
    [allItems, selectedIds]
  );

  const totalAmount = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.price, 0),
    [selectedItems]
  );

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((s) => {
      if (activeCategory !== "all" && s.category !== activeCategory) {
        return false;
      }
      if (priceFilter === "under-20" && s.price > 20) {
        return false;
      }
      if (priceFilter === "popular" && !s.popular) {
        return false;
      }
      if (
        q &&
        !s.name.toLowerCase().includes(q) &&
        !s.subtitle.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeCategory, priceFilter, searchQuery]);

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      `Hello *NK Gents Salon*! I would like to book a grooming session.`,
      "",
    ];
    if (customerName.trim()) {
      lines.push(`*Name:* ${customerName.trim()}`);
    }
    if (preferredTime.trim()) {
      lines.push(`*Preferred Time:* ${preferredTime.trim()}`);
    }
    if (selectedItems.length > 0) {
      lines.push("", "*Selected Services:*");
      selectedItems.forEach((item) => {
        lines.push(`• ${item.name} — AED ${item.price}`);
      });
      lines.push("", `*Estimated Total:* AED ${totalAmount}`);
    } else {
      lines.push(
        "Please share your next available slot at Al Khazna Centre, Shop #13A."
      );
    }
    return `https://wa.me/${SALON_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  return (
    <div className="min-h-screen bg-[#0a0908] text-[#f5f2eb]">
      {/* Sticky Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#d4af37]/20 bg-[#0a0908]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/60 bg-[#15120e] text-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.18)] transition group-hover:border-[#f3d778]">
              <Scissors className="h-5 w-5" />
            </div>
            <div>
              <p className="font-serif-display text-lg font-bold tracking-wider text-[#f6e297] sm:text-xl">
                NK GENTS SALON
              </p>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#a89f8d]">
                Al Karama · Dubai
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#d6cfc2] md:flex">
            <a href="#transformations" className="transition hover:text-[#f3d778]">
              Before &amp; After
            </a>
            <a href="#services" className="transition hover:text-[#f3d778]">
              Services
            </a>
            <a href="#combos" className="transition hover:text-[#f3d778]">
              Combo Packages
            </a>
            <a href="#addons" className="transition hover:text-[#f3d778]">
              Add-Ons
            </a>
            <a href="#location" className="transition hover:text-[#f3d778]">
              Location
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setBookingOpen(true)}
              className="gold-gradient-bg inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#0a0908] shadow-[0_0_25px_rgba(212,175,55,0.28)] transition hover:brightness-110 sm:px-5 sm:py-2.5"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Book Now</span>
              {selectedItems.length > 0 && (
                <span className="ml-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0a0908] px-1.5 text-[11px] font-bold text-[#f3d778]">
                  {selectedItems.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="rounded-lg border border-[#d4af37]/30 p-2 text-[#d4af37] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#d4af37]/15 bg-[#100e0c] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-[#d6cfc2]">
              <a
                href="#transformations"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-[#f3d778]"
              >
                Before &amp; After
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-[#f3d778]"
              >
                Services
              </a>
              <a
                href="#combos"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-[#f3d778]"
              >
                Combo Packages
              </a>
              <a
                href="#addons"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-[#f3d778]"
              >
                Additional Services
              </a>
              <a
                href="#location"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-[#f3d778]"
              >
                Location & Contact
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden border-b border-[#d4af37]/15">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/hero-salon.jpg"
            alt="NK Gents Salon luxury interior in Al Karama, Dubai"
            fill
            priority
            className="object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908] via-[#0a0908]/75 to-[#0a0908]/60" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0908] via-[#0a0908]/60 to-transparent" />
        </div>

        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#16130e]/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#f3d778]">
              <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
              <span>Haircut from AED 15 · Al Karama, Dubai</span>
            </div>

            <h1 className="font-serif-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Fresh Cuts.{" "}
              <span className="gold-gradient-text block sm:inline">
                Sharp Looks.
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-[#cfc8ba] sm:text-lg">
              {SALON_INFO.heroSubheadline}. Experience precision haircuts, clean
              beard styling, relaxing head massages, and rejuvenating facials at{" "}
              <span className="font-semibold text-[#f3d778]">
                {SALON_INFO.address.building}, {SALON_INFO.address.shop}
              </span>
              .
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setBookingOpen(true)}
                className="gold-gradient-bg inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#0a0908] shadow-[0_10px_35px_rgba(212,175,55,0.3)] transition hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Book Your Session</span>
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/45 bg-[#14110d]/80 px-7 py-3.5 text-sm font-semibold uppercase tracking-wider text-[#f3d778] transition hover:border-[#f3d778] hover:bg-[#1e1913]"
              >
                <span>View Full Menu</span>
              </a>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-4 border-t border-[#d4af37]/20 pt-8 sm:grid-cols-3">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#d4af37]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#f3d778]">
                    Visit Us
                  </p>
                  <p className="mt-0.5 text-sm text-[#cfc8ba]">
                    Al Khazna Centre, Shop #13A, Al Karama
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#d4af37]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#f3d778]">
                    Call / WhatsApp
                  </p>
                  <a
                    href={SALON_INFO.phoneHref}
                    className="mt-0.5 block text-sm text-[#cfc8ba] hover:text-white"
                  >
                    {SALON_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-[#d4af37]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#f3d778]">
                    Our Promise
                  </p>
                  <p className="mt-0.5 text-sm text-[#cfc8ba]">
                    {SALON_INFO.tagline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Brand Pillars & Visuals */}
      <section className="border-b border-[#d4af37]/15 bg-[#0e0c0a] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d4af37]">
                {SALON_INFO.motto}
              </p>
              <h2 className="font-serif-display mt-3 text-3xl font-bold text-white sm:text-4xl">
                A Good Grooming Routine Boosts Your{" "}
                <span className="gold-gradient-text">Confidence</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#bfb7a8] sm:text-base">
                Whether you&apos;re getting ready for work, a special occasion,
                or simply refreshing your everyday look, NK Gents Salon brings
                affordable luxury grooming right to the heart of Al Karama,
                Dubai.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  {
                    title: "Sharp Look",
                    desc: "Trendy fades, classic cuts & crisp line-ups",
                  },
                  {
                    title: "Well Groomed",
                    desc: "Precision beard trims, shaves & coloring",
                  },
                  {
                    title: "More Confident",
                    desc: "Relaxing facials, de-tan & nourishing hair spa",
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-[#d4af37]/20 bg-[#15120e] p-4"
                  >
                    <p className="font-serif-display text-lg font-bold text-[#f3d778]">
                      {pillar.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#a89f8d]">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#d4af37]/25">
                <Image
                  src="/images/haircut-craft.jpg"
                  alt="Precision haircut and beard grooming at NK Gents Salon"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative mt-6 aspect-[4/5] overflow-hidden rounded-2xl border border-[#d4af37]/25">
                <Image
                  src="/images/spa-grooming.jpg"
                  alt="Relaxing facial and head massage at NK Gents Salon"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Interactive Transformation Showcase */}
      <BeforeAfterShowcase
        selectedIds={selectedIds}
        onToggleCombo={toggleItem}
      />

      {/* Services Menu Section */}
      <section id="services" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d4af37]">
                Style · Groom · Relax · Recharge
              </p>
              <h2 className="font-serif-display mt-2 text-4xl font-bold text-white sm:text-5xl">
                Our <span className="gold-gradient-text">Services</span>
              </h2>
              <p className="mt-2 text-sm text-[#a89f8d]">
                Tap any service to add it to your WhatsApp booking list.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: "All Services" },
                { key: "hair-beard", label: "Hair & Beard" },
                { key: "facial-skin", label: "Facials & Skin" },
                { key: "spa-relax", label: "Spa & Massage" },
              ].map((tab) => {
                const active = activeCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() =>
                      setActiveCategory(tab.key as CategoryFilter)
                    }
                    className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                      active
                        ? "gold-gradient-bg text-[#0a0908]"
                        : "border border-[#d4af37]/25 bg-[#14110d] text-[#cfc8ba] hover:border-[#d4af37]/60"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search & Quick Price/Popularity Filters */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#8d8475]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search haircut, beard, facial..."
                className="w-full rounded-full border border-[#d4af37]/25 bg-[#12100d] py-2.5 pl-10 pr-4 text-sm text-white placeholder-[#787062] focus:border-[#f3d778] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { key: "all", label: "All Prices" },
                { key: "under-20", label: "AED 10 – 20" },
                { key: "popular", label: "Most Popular" },
              ].map((pf) => {
                const active = priceFilter === pf.key;
                return (
                  <button
                    key={pf.key}
                    type="button"
                    onClick={() =>
                      setPriceFilter(pf.key as "all" | "under-20" | "popular")
                    }
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? "border border-[#f3d778] bg-[#1f1a12] text-[#f3d778]"
                        : "border border-[#d4af37]/20 bg-[#0e0c0a] text-[#a89f8d] hover:text-white"
                    }`}
                  >
                    {pf.label}
                  </button>
                );
              })}

              {selectedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedIds([])}
                  className="inline-flex items-center gap-1.5 rounded-full border border-red-400/30 bg-red-950/20 px-3.5 py-1.5 text-xs font-medium text-red-300 transition hover:bg-red-950/40"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Clear ({selectedIds.length})</span>
                </button>
              )}
            </div>
          </div>

          {filteredServices.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-[#d4af37]/20 bg-[#12100d] p-8 text-center">
              <p className="text-sm text-[#cfc8ba]">
                No services matched your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("all");
                  setPriceFilter("all");
                  setSearchQuery("");
                }}
                className="mt-4 rounded-full border border-[#d4af37]/40 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#f3d778] hover:border-[#f3d778]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service) => {
              const isSelected = selectedIds.includes(service.id);
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => toggleItem(service.id)}
                  className={`group flex items-center justify-between rounded-2xl border p-5 text-left transition ${
                    isSelected
                      ? "border-[#f3d778] bg-[#1d1811] shadow-[0_0_25px_rgba(212,175,55,0.16)]"
                      : "border-[#d4af37]/20 bg-[#12100d] hover:border-[#d4af37]/50 hover:bg-[#171410]"
                  }`}
                >
                  <div className="pr-4">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-semibold text-white group-hover:text-[#f6e297]">
                        {service.name}
                      </h3>
                      {service.popular && (
                        <span className="rounded bg-[#d4af37]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#f3d778]">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[#a89f8d]">
                      {service.subtitle}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span className="font-serif-display text-2xl font-bold text-[#f3d778]">
                      AED {service.price}
                    </span>
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                        isSelected
                          ? "border-[#f3d778] bg-[#d4af37] text-[#0a0908]"
                          : "border-[#d4af37]/35 text-[#d4af37] group-hover:border-[#f3d778]"
                      }`}
                    >
                      {isSelected ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
          )}
        </div>
      </section>

      {/* Combo Packages Section */}
      <section
        id="combos"
        className="border-y border-[#d4af37]/15 bg-[#0e0c0a] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d4af37]">
              Great Savings · Complete Grooming
            </p>
            <h2 className="font-serif-display mt-2 text-4xl font-bold text-white sm:text-5xl">
              Combo <span className="gold-gradient-text">Packages</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#a89f8d]">
              Curated grooming bundles designed for maximum value. Save up to
              AED 10 on every combo session.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {COMBO_PACKAGES.map((combo) => {
              const isSelected = selectedIds.includes(combo.id);
              return (
                <div
                  key={combo.id}
                  className={`relative flex flex-col justify-between rounded-2xl border p-6 transition ${
                    isSelected
                      ? "border-[#f3d778] bg-[#1d1811] shadow-[0_0_30px_rgba(212,175,55,0.18)]"
                      : combo.featured
                      ? "border-[#d4af37]/45 bg-[#15120d]"
                      : "border-[#d4af37]/20 bg-[#12100d]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#d4af37]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#f3d778]">
                        Save AED {combo.saveAmount}
                      </span>
                      {combo.featured && (
                        <span className="text-[11px] font-semibold uppercase tracking-widest text-[#d4af37]">
                          ★ Best Value
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif-display mt-4 text-2xl font-bold text-white">
                      {combo.name}
                    </h3>

                    <ul className="mt-4 space-y-2">
                      {combo.includes.map((inc) => (
                        <li
                          key={inc}
                          className="flex items-center gap-2 text-sm text-[#cfc8ba]"
                        >
                          <Check className="h-4 w-4 shrink-0 text-[#d4af37]" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#d4af37]/15 pt-4">
                    <div>
                      <span className="text-xs text-[#8d8475] line-through">
                        AED {combo.regularPrice}
                      </span>
                      <p className="font-serif-display text-3xl font-bold text-[#f3d778]">
                        AED {combo.price}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleItem(combo.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                        isSelected
                          ? "bg-[#f3d778] text-[#0a0908]"
                          : "border border-[#d4af37]/50 text-[#f3d778] hover:bg-[#d4af37] hover:text-[#0a0908]"
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          <span>Select</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section id="addons" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#d4af37]/25 bg-[#12100d] p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d4af37]">
                  Quick Upgrades
                </p>
                <h2 className="font-serif-display mt-1 text-3xl font-bold text-white">
                  Additional <span className="gold-gradient-text">Services</span>
                </h2>
              </div>
              <p className="text-xs text-[#a89f8d]">
                Pair any add-on with your haircut or facial session.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ADDITIONAL_SERVICES.map((addon) => {
                const isSelected = selectedIds.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleItem(addon.id)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left transition ${
                      isSelected
                        ? "border-[#f3d778] bg-[#1e1912]"
                        : "border-[#d4af37]/20 bg-[#0b0a08] hover:border-[#d4af37]/50"
                    }`}
                  >
                    <span className="pr-3 text-sm font-medium text-[#e9e3d7]">
                      {addon.name}
                    </span>
                    <div className="flex shrink-0 items-center gap-2.5">
                      <span className="font-serif-display text-lg font-bold text-[#f3d778]">
                        AED {addon.price}
                      </span>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                          isSelected
                            ? "border-[#f3d778] bg-[#d4af37] text-[#0a0908]"
                            : "border-[#d4af37]/35 text-[#d4af37]"
                        }`}
                      >
                        {isSelected ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Plus className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Location & Contact Section */}
      <section
        id="location"
        className="border-t border-[#d4af37]/15 bg-[#0e0c0a] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d4af37]">
                Find Us In Al Karama
              </p>
              <h2 className="font-serif-display mt-2 text-4xl font-bold text-white sm:text-5xl">
                Visit <span className="gold-gradient-text">NK Gents Salon</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#bfb7a8] sm:text-base">
                Conveniently located right near Karama Park in the Zain
                Restaurant Building. Walk-ins are welcome, or message us on
                WhatsApp to reserve your chair.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4 rounded-2xl border border-[#d4af37]/20 bg-[#14110d] p-5">
                  <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-[#d4af37]" />
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#f3d778]">
                      Salon Address
                    </h3>
                    <p className="mt-1 text-sm text-[#e9e3d7]">
                      {SALON_INFO.address.building}, {SALON_INFO.address.shop}
                    </p>
                    <p className="text-sm text-[#a89f8d]">
                      {SALON_INFO.address.landmark}
                    </p>
                    <p className="text-sm text-[#a89f8d]">
                      {SALON_INFO.address.area}, {SALON_INFO.address.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-[#d4af37]/20 bg-[#14110d] p-5">
                  <Phone className="mt-0.5 h-6 w-6 shrink-0 text-[#d4af37]" />
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[#f3d778]">
                      Call or WhatsApp
                    </h3>
                    <a
                      href={SALON_INFO.phoneHref}
                      className="mt-1 block text-lg font-semibold text-white hover:text-[#f3d778]"
                    >
                      {SALON_INFO.phoneDisplay}
                    </a>
                    <p className="mt-0.5 text-xs text-[#a89f8d]">
                      Instant appointment booking & inquiries
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SALON_INFO.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-gradient-bg inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#0a0908] transition hover:brightness-110"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href={SALON_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#15120e] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#f3d778] transition hover:border-[#f3d778]"
                >
                  <Instagram className="h-4 w-4" />
                  <span>{SALON_INFO.handle}</span>
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#d4af37]/25 bg-[#14110d] p-2">
              <iframe
                title="NK Gents Salon Location - Al Khazna Centre, Al Karama, Dubai"
                src="https://www.google.com/maps?q=Al+Khazna+Centre+Al+Karama+Dubai&output=embed"
                className="h-full min-h-[380px] w-full rounded-2xl border-0 grayscale contrast-125 invert-[0.92]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#d4af37]/20 bg-[#080706] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <p className="font-serif-display text-xl font-bold tracking-wider text-[#f3d778]">
              NK GENTS SALON
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#8d8475]">
              {SALON_INFO.tagline}
            </p>
          </div>
          <p className="text-xs text-[#8d8475]">
            Al Khazna Centre, Shop #13A · Al Karama, Dubai ·{" "}
            {SALON_INFO.phoneDisplay}
          </p>
        </div>
      </footer>

      {/* Floating Selection Bar */}
      {selectedItems.length > 0 && !bookingOpen && (
        <div className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2">
          <button
            type="button"
            onClick={() => setBookingOpen(true)}
            className="gold-gradient-bg flex w-full items-center justify-between rounded-2xl px-5 py-3.5 text-[#0a0908] shadow-[0_15px_45px_rgba(0,0,0,0.7)] transition hover:brightness-105"
          >
            <div className="flex items-center gap-3">
              <ShoppingBag className="h-5 w-5" />
              <div className="text-left">
                <p className="text-xs font-bold uppercase tracking-wider">
                  {selectedItems.length}{" "}
                  {selectedItems.length === 1 ? "Service" : "Services"} Selected
                </p>
                <p className="text-xs font-medium opacity-85">
                  Tap to book on WhatsApp
                </p>
              </div>
            </div>
            <span className="font-serif-display text-2xl font-bold">
              AED {totalAmount}
            </span>
          </button>
        </div>
      )}

      {/* WhatsApp Booking Modal */}
      {bookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-[#d4af37]/35 bg-[#12100d] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#d4af37]/15 pb-4">
              <div>
                <h3 className="font-serif-display text-2xl font-bold text-[#f3d778]">
                  Book Your Grooming Session
                </h3>
                <p className="text-xs text-[#a89f8d]">
                  Confirm directly with NK Gents Salon on WhatsApp
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBookingOpen(false)}
                aria-label="Close booking modal"
                className="rounded-full border border-[#d4af37]/25 p-2 text-[#a89f8d] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {selectedItems.length > 0 ? (
                <div className="max-h-48 space-y-2 overflow-y-auto rounded-2xl border border-[#d4af37]/20 bg-[#0b0a08] p-4">
                  {selectedItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-[#e9e3d7]">{item.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-[#f3d778]">
                          AED {item.price}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          className="text-xs text-[#8d8475] hover:text-red-400"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center justify-between border-t border-[#d4af37]/15 pt-2.5 text-base font-bold">
                    <span className="text-white">Estimated Total</span>
                    <span className="text-[#f3d778]">AED {totalAmount}</span>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-[#d4af37]/20 bg-[#0b0a08] p-4 text-xs text-[#a89f8d]">
                  No specific services selected yet — you can still message us
                  directly on WhatsApp or close this window to pick services from
                  the menu.
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#cfc8ba]">
                    Your Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Ahmed"
                    className="w-full rounded-xl border border-[#d4af37]/25 bg-[#0b0a08] px-3.5 py-2.5 text-sm text-white placeholder-[#6d665a] focus:border-[#f3d778] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#cfc8ba]">
                    Preferred Time (Optional)
                  </label>
                  <div className="relative">
                    <Clock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-[#8d8475]" />
                    <input
                      type="text"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      placeholder="e.g. Today 6:30 PM"
                      className="w-full rounded-xl border border-[#d4af37]/25 bg-[#0b0a08] py-2.5 pl-9 pr-3.5 text-sm text-white placeholder-[#6d665a] focus:border-[#f3d778] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gold-gradient-bg flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#0a0908] transition hover:brightness-110"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Booking on WhatsApp</span>
                </a>
                <a
                  href={SALON_INFO.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#d4af37]/40 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#f3d778] hover:border-[#f3d778]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
