"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Award,
  Check,
  Clock,
  Compass,
  Factory,
  Hammer,
  KeyRound,
  Layers,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import type { SiteContentData } from "@/lib/defaultContent";
import InteractiveDiscovery from "./InteractiveDiscovery";

const CATEGORIES = ["All", "Full Home", "Modular Kitchen", "Wardrobes", "Living Room"] as const;

const SERVICES = [
  {
    icon: Layers,
    title: "Modular Kitchens",
    desc: "BWP marine-grade plywood, German Hettich/Blum hardware, and zero-joint PUR edge banding crafted directly in our plant.",
  },
  {
    icon: Sparkles,
    title: "Luxury Wardrobes",
    desc: "Floor-to-ceiling fluted glass, matte acrylic, and sensor-lit walk-in wardrobes engineered for silent daily glide.",
  },
  {
    icon: Compass,
    title: "Turnkey Full Homes",
    desc: "End-to-end 3D design, false ceilings, bespoke lighting, wall panelling, and custom furniture under one accountable roof.",
  },
  {
    icon: Award,
    title: "Commercial & Villas",
    desc: "Architectural millwork, executive lounges, and signature villa interiors manufactured at direct plant pricing.",
  },
];

const PROCESS = [
  {
    step: "01",
    icon: Compass,
    title: "Discovery & 3D Concept",
    desc: "We understand your lifestyle, floor plan, and budget—then present photorealistic 3D renders and transparent factory BOQs.",
  },
  {
    step: "02",
    icon: Factory,
    title: "In-House Plant Production",
    desc: "Your modules are precision-cut and pressed inside our own Bengaluru factory. Visit anytime to inspect your actual materials.",
  },
  {
    step: "03",
    icon: Hammer,
    title: "Dust-Free Site Installation",
    desc: "Pre-finished panels arrive ready for clean, rapid assembly by our trained in-house carpentry team—no third-party contractors.",
  },
  {
    step: "04",
    icon: KeyRound,
    title: "45-Day Handover & Warranty",
    desc: "Every hinge, light, and edge passes a 40-point quality audit before key handover, backed by our 10-year factory warranty.",
  },
];

export default function LandingClient({ content }: { content: SiteContentData }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredPortfolio =
    activeCategory === "All"
      ? content.portfolio
      : content.portfolio.filter((item) => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#080808] text-[#f4f1ea]">
      {/* Sticky Navbar */}
      <header className="fixed top-0 inset-x-0 z-50 bg-[#080808]/80 backdrop-blur-lg border-b border-[#B38B45]/20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white p-1 flex items-center justify-center shadow-md">
              <Image
                src="/logo.png"
                alt="Dhamu Interiors Logo"
                width={44}
                height={44}
                className="object-contain"
                priority
              />
            </div>
            <div>
              <span className="block font-[family-name:var(--font-serif)] text-xl tracking-[0.22em] text-[#E8CC8C] font-semibold leading-none">
                DHAMU
              </span>
              <span className="block text-[10px] tracking-[0.35em] text-[#B38B45] uppercase mt-1">
                Interiors
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-neutral-300">
            <a href="#factory" className="hover:text-[#E8CC8C] transition">Our Plant</a>
            <a href="#expertise" className="hover:text-[#E8CC8C] transition">Expertise</a>
            <a href="#portfolio" className="hover:text-[#E8CC8C] transition">Deliveries</a>
            <a href="#process" className="hover:text-[#E8CC8C] transition">Process</a>
            <a href="#reviews" className="hover:text-[#E8CC8C] transition">Reviews</a>
            <a href="#discover" className="gold-btn px-5 py-2.5 rounded-full font-semibold tracking-wider">
              Plan Your Space
            </a>
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#D4AF6A]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0E0E0E] border-b border-[#B38B45]/20 px-6 py-6 flex flex-col gap-4 text-sm uppercase tracking-widest">
            <a onClick={() => setMobileMenuOpen(false)} href="#factory" className="text-neutral-300">Our Plant</a>
            <a onClick={() => setMobileMenuOpen(false)} href="#expertise" className="text-neutral-300">Expertise</a>
            <a onClick={() => setMobileMenuOpen(false)} href="#portfolio" className="text-neutral-300">Deliveries</a>
            <a onClick={() => setMobileMenuOpen(false)} href="#process" className="text-neutral-300">Process</a>
            <a onClick={() => setMobileMenuOpen(false)} href="#discover" className="gold-btn text-center py-3 rounded-full font-semibold">
              Plan Your Space
            </a>
          </div>
        )}
      </header>

      {/* Hero Section with Project Delivery Background Video */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
          className="absolute inset-0 w-full h-full object-cover opacity-40 scale-105"
          src={content.heroVideoUrl}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/80 via-[#080808]/55 to-[#080808]" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#B38B45]/40 bg-black/60 text-[11px] uppercase tracking-[0.26em] text-[#E8CC8C] mb-8">
              <Factory className="w-3.5 h-3.5 text-[#D4AF6A]" />
              {content.heroTagline}
            </span>

            <h1 className="font-[family-name:var(--font-serif)] text-4xl sm:text-6xl md:text-7xl font-medium tracking-tight leading-[1.08] mb-6">
              <span className="gold-gradient-text">{content.heroHeadline}</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-neutral-300 max-w-3xl mx-auto font-light leading-relaxed mb-10">
              {content.heroSubheadline}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#discover"
                className="gold-btn px-8 py-4 rounded-full font-semibold tracking-wide text-sm flex items-center gap-2"
              >
                Design My Space <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#factory"
                className="px-8 py-4 rounded-full border border-[#B38B45]/50 text-[#E8CC8C] text-sm tracking-wide hover:bg-[#B38B45]/10 transition"
              >
                Explore Factory-Direct Pricing
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="border-y border-[#B38B45]/20 bg-[#0E0E0E]">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: content.projectsDelivered, label: "Homes Delivered" },
            { value: content.costSavings, label: "Saved vs Middlemen" },
            { value: content.deliveryDays, label: "Move-In Guarantee" },
            { value: content.warrantyYears, label: "Factory Warranty" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl font-semibold text-[#E8CC8C]">
                {stat.value}
              </p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-400 mt-1.5">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Own Production Plant USP Section */}
      <section id="factory" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-[#B38B45]">
            Why Pay For Middlemen?
          </span>
          <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-5xl font-medium mt-3">
            Our Own Production Plant.{" "}
            <span className="gold-gradient-text">Higher Standards, Lower Cost.</span>
          </h2>
          <p className="text-neutral-400 mt-4 leading-relaxed">
            Most interior brands act as sales agencies—outsourcing your home to third-party vendors and stacking 30% warehouse & broker margins. Dhamu Interiors manufactures every panel in-house.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Traditional Model */}
          <div className="p-8 sm:p-10 rounded-3xl bg-[#0F0F0F] border border-neutral-800/80">
            <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
              Traditional Interior Brands
            </span>
            <h3 className="font-[family-name:var(--font-serif)] text-2xl text-neutral-300 mt-2 mb-6">
              Outsourced & Marked Up
            </h3>
            <ul className="space-y-4 text-sm text-neutral-400">
              {[
                "25–35% hidden commissions for brokers, showrooms & warehouses",
                "Outsourced to unknown local sub-contractors with inconsistent finish",
                "Frequent timeline delays due to third-party factory queues",
                "You never see the actual plywood or hardware before installation",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <X className="w-4 h-4 text-neutral-600 mt-0.5 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Dhamu Factory-Direct Model */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#17130B] via-[#11100D] to-[#0D0D0D] gold-border-glow">
            <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF6A]">
              Dhamu Interiors • Factory-Direct
            </span>
            <h3 className="font-[family-name:var(--font-serif)] text-2xl text-[#E8CC8C] mt-2 mb-6">
              Direct From Our Production Plant
            </h3>
            <ul className="space-y-4 text-sm text-neutral-200">
              {[
                "Zero middlemen or warehouse markups—save 25–30% immediately",
                "German CNC cutting & seamless PUR edge banding under our roof",
                "Walk into our Bengaluru plant and inspect your materials live",
                "Direct accountability from raw sheet to 10-year warranty handover",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#D4AF6A] mt-0.5 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Expertise / Services */}
      <section id="expertise" className="py-24 px-6 bg-[#0C0C0C] border-y border-[#B38B45]/15">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#B38B45]">
                Craftsmanship & Capabilities
              </span>
              <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-5xl font-medium mt-3">
                Bespoke Spaces Built To Last
              </h2>
            </div>
            <a
              href="#discover"
              className="text-xs uppercase tracking-[0.2em] text-[#D4AF6A] hover:underline flex items-center gap-1"
            >
              Request Custom Quote <ArrowDownRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((svc, idx) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="p-7 rounded-2xl bg-[#121212] border border-neutral-800 hover:border-[#B38B45]/70 transition group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1B160D] border border-[#B38B45]/30 flex items-center justify-center mb-6 group-hover:scale-105 transition">
                  <svc.icon className="w-5 h-5 text-[#D4AF6A]" />
                </div>
                <h3 className="font-[family-name:var(--font-serif)] text-2xl text-white mb-2">
                  {svc.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{svc.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio / Project Deliveries */}
      <section id="portfolio" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.25em] text-[#B38B45]">
            Recent Project Deliveries
          </span>
          <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-5xl font-medium mt-3">
            Spaces That Speak For Themselves
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-[0.16em] transition ${
                activeCategory === cat
                  ? "bg-[#B38B45] text-black font-semibold"
                  : "bg-[#121212] text-neutral-400 border border-neutral-800 hover:border-[#B38B45]/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {filteredPortfolio.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="group rounded-3xl overflow-hidden bg-[#111111] border border-neutral-800/90 hover:border-[#B38B45]/60 transition"
            >
              <div className="relative h-72 sm:h-80 overflow-hidden bg-black">
                {item.mediaType === "video" ? (
                  <video
                    src={item.mediaUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.mediaUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  />
                )}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-[#B38B45]/40 text-[10px] uppercase tracking-widest text-[#E8CC8C]">
                  {item.category}
                </div>
              </div>
              <div className="p-7">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-[family-name:var(--font-serif)] text-2xl text-white">
                    {item.title}
                  </h3>
                  <span className="text-xs text-neutral-500 flex items-center gap-1 shrink-0">
                    <MapPin className="w-3.5 h-3.5 text-[#B38B45]" />
                    {item.location}
                  </span>
                </div>
                <p className="text-xs text-[#D4AF6A] mt-3 tracking-wide">{item.highlight}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4-Step Process */}
      <section id="process" className="py-24 px-6 bg-[#0C0C0C] border-y border-[#B38B45]/15">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-[#B38B45]">
              Predictable Execution
            </span>
            <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-5xl font-medium mt-3">
              From Blueprint To Key Handover
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS.map((p) => (
              <div key={p.step} className="p-7 rounded-2xl bg-[#121212] border border-neutral-800 relative">
                <span className="font-[family-name:var(--font-serif)] text-5xl text-[#B38B45]/20 font-bold absolute top-5 right-6">
                  {p.step}
                </span>
                <p.icon className="w-6 h-6 text-[#D4AF6A] mb-5" />
                <h3 className="font-[family-name:var(--font-serif)] text-2xl text-white mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.25em] text-[#B38B45]">
            Client Stories
          </span>
          <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-5xl font-medium mt-3">
            Trusted By Bengaluru Homeowners
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {content.testimonials.map((t) => (
            <div key={t.id} className="p-8 rounded-3xl bg-[#111111] border border-neutral-800 flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4AF6A] text-[#D4AF6A]" />
                  ))}
                </div>
                <p className="text-sm text-neutral-300 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-neutral-800/80">
                <p className="text-sm font-semibold text-[#E8CC8C]">{t.name}</p>
                <p className="text-xs text-neutral-500 mt-0.5">{t.project}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Conversational Questionnaire */}
      <section id="discover" className="py-24 px-6 bg-gradient-to-b from-[#080808] via-[#100E0A] to-[#080808]">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.25em] text-[#B38B45]">
            60-Second Interactive Space Brief
          </span>
          <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-5xl font-medium mt-3">
            Let&apos;s Understand Your Vision
          </h2>
          <p className="text-sm text-neutral-400 mt-3">
            Answer 5 quick taps—no tedious forms. Get a factory-direct cost estimate tailored to your home.
          </p>
        </div>

        <InteractiveDiscovery whatsappNumber={content.whatsapp} />
      </section>

      {/* Footer (Zero links to hidden admin panels) */}
      <footer className="border-t border-[#B38B45]/20 bg-[#050505] py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 items-center">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-white p-1.5 flex items-center justify-center">
              <Image src="/logo.png" alt="Dhamu Interiors" width={48} height={48} className="object-contain" />
            </div>
            <div>
              <p className="font-[family-name:var(--font-serif)] text-xl tracking-[0.2em] text-[#E8CC8C]">
                DHAMU INTERIORS
              </p>
              <p className="text-xs text-neutral-500 mt-1">
                In-House Production Plant • Factory-Direct Luxury
              </p>
            </div>
          </div>

          <div className="space-y-2.5 text-sm text-neutral-400">
            <a
              href={content.gbpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 hover:text-[#E8CC8C] transition"
            >
              <MapPin className="w-4 h-4 text-[#B38B45] mt-0.5 shrink-0" />
              <span>{content.address} (View on Google Maps)</span>
            </a>
            <a
              href={`tel:${content.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-2.5 hover:text-[#E8CC8C] transition"
            >
              <Phone className="w-4 h-4 text-[#B38B45] shrink-0" />
              <span>{content.phone}</span>
            </a>
          </div>

          <div className="md:text-right text-xs text-neutral-500 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#B38B45]/25 text-[#D4AF6A]">
              <ShieldCheck className="w-3.5 h-3.5" /> 10-Year Factory Warranty
            </div>
            <p>© {new Date().getFullYear()} Dhamu Interiors. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
