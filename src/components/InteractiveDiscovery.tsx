"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Home,
  Palette,
  Sparkles,
  Wallet,
  MessageCircle,
} from "lucide-react";

interface Props {
  whatsappNumber: string;
}

const STEPS = [
  {
    key: "propertyType",
    icon: Home,
    kicker: "Step 1 of 6",
    question: "What kind of space are we bringing to life?",
    subtitle: "Pick the closest match so we can tailor your layout & material plan.",
    options: [
      { label: "2 BHK Apartment", tag: "Smart space optimization" },
      { label: "3 BHK Apartment", tag: "Most popular in Bengaluru" },
      { label: "Luxury Villa / Duplex", tag: "Bespoke architectural finish" },
      { label: "Commercial / Office", tag: "Turnkey workspace build" },
    ],
  },
  {
    key: "scope",
    icon: Sparkles,
    kicker: "Step 2 of 6",
    question: "Where should we focus our craftsmanship?",
    subtitle: "Everything is built in-house at our Bengaluru production plant.",
    options: [
      { label: "Full Home Interiors", tag: "Kitchen, wardrobes, TV unit & false ceiling" },
      { label: "Modular Kitchen & Wardrobes", tag: "High-precision factory modules" },
      { label: "Living & Master Suite", tag: "Statement walls & custom furniture" },
      { label: "Complete Renovation", tag: "Transform an existing space" },
    ],
  },
  {
    key: "stylePreference",
    icon: Palette,
    kicker: "Step 3 of 6",
    question: "Which aesthetic feels most like home to you?",
    subtitle: "Our designers will prepare 3D mood boards around your taste.",
    options: [
      { label: "Modern Minimal Luxury", tag: "Clean lines, muted tones & gold accents" },
      { label: "Warm Contemporary", tag: "Natural veneers, fluted glass & soft lighting" },
      { label: "Neo-Classical Royale", tag: "Mouldings, marble textures & timeless brass" },
      { label: "Not Sure — Guide Me", tag: "Let our senior architect curate options" },
    ],
  },
  {
    key: "timeline",
    icon: Calendar,
    kicker: "Step 4 of 6",
    question: "When are you planning to move in?",
    subtitle: "Direct factory scheduling lets us guarantee 45-day handovers.",
    options: [
      { label: "Within 45 Days", tag: "Priority plant slot" },
      { label: "In 2–3 Months", tag: "Ideal for custom 3D detailing" },
      { label: "In 3–6 Months", tag: "Possession coming up soon" },
      { label: "Just Exploring & Budgeting", tag: "Get a realistic factory-direct benchmark" },
    ],
  },
  {
    key: "budget",
    icon: Wallet,
    kicker: "Step 5 of 6",
    question: "What investment range feels comfortable?",
    subtitle: "Remember: factory-direct pricing saves 25–30% compared to aggregators.",
    options: [
      { label: "₹5L – ₹8L", tag: "Essential factory-finish package" },
      { label: "₹8L – ₹15L", tag: "Premium full-home interiors" },
      { label: "₹15L – ₹25L", tag: "Signature luxury materials" },
      { label: "₹25L+ Bespoke", tag: "Villa & flagship residences" },
    ],
  },
];

export default function InteractiveDiscovery({ whatsappNumber }: Props) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [contact, setContact] = useState({ name: "", phone: "", location: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const totalSteps = STEPS.length + 1;
  const progress = Math.round(((step + 1) / totalSteps) * 100);

  const selectOption = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setStep((prev) => prev + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...answers, ...contact }),
      });
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const whatsappText = encodeURIComponent(
    `Hi Dhamu Interiors! I just completed my space discovery:
• Space: ${answers.propertyType}
• Scope: ${answers.scope}
• Style: ${answers.stylePreference}
• Timeline: ${answers.timeline}
• Budget: ${answers.budget}
• Location: ${contact.location || "Bengaluru"}
Name: ${contact.name}`
  );

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto p-10 md:p-12 rounded-3xl bg-[#111111] gold-border-glow text-center"
      >
        <div className="w-16 h-16 rounded-full bg-[#B38B45]/15 border border-[#B38B45]/40 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8 text-[#D4AF6A]" />
        </div>
        <h3 className="font-[family-name:var(--font-serif)] text-3xl md:text-4xl text-white mb-3">
          Your Personal Design Brief Is Ready
        </h3>
        <p className="text-neutral-400 leading-relaxed mb-8">
          Thank you, <span className="text-[#E8CC8C] font-medium">{contact.name}</span>. Our senior design consultant is reviewing your{" "}
          <span className="text-white">{answers.propertyType}</span> requirements and will reach out with a transparent factory-direct estimate and a plant-visit invite.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-btn px-7 py-3.5 rounded-full font-semibold text-sm flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" /> Fast-Track on WhatsApp
          </a>
          <button
            onClick={() => {
              setSubmitted(false);
              setStep(0);
              setAnswers({});
              setContact({ name: "", phone: "", location: "" });
            }}
            className="px-6 py-3.5 rounded-full border border-neutral-800 text-xs uppercase tracking-widest text-neutral-400 hover:border-[#B38B45] hover:text-[#D4AF6A] transition"
          >
            Start Another Brief
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 sm:p-10 md:p-12 rounded-3xl bg-[#101010] gold-border-glow relative overflow-hidden">
      {/* Progress Header */}
      <div className="flex items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="p-2 rounded-full border border-neutral-800 hover:border-[#B38B45] text-neutral-400 hover:text-[#D4AF6A] transition"
              aria-label="Previous step"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF6A]">
            {step < STEPS.length ? STEPS[step].kicker : "Final Step • 6 of 6"}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-neutral-500">{progress}%</span>
          <div className="w-28 sm:w-36 h-1.5 bg-neutral-900 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#856328] via-[#B38B45] to-[#E8CC8C] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Selected Summary Pills */}
      {Object.keys(answers).length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {Object.entries(answers).map(([k, v]) => (
            <span
              key={k}
              className="text-[11px] px-3 py-1 rounded-full bg-[#191610] border border-[#B38B45]/30 text-[#D4AF6A]"
            >
              {v}
            </span>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {step < STEPS.length ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.24 }}
          >
            <div className="flex items-start gap-3 mb-2">
              {(() => {
                const Icon = STEPS[step].icon;
                return <Icon className="w-6 h-6 text-[#D4AF6A] mt-1 shrink-0" />;
              })()}
              <div>
                <h3 className="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl md:text-4xl text-white font-medium">
                  {STEPS[step].question}
                </h3>
                <p className="text-sm text-neutral-400 mt-1">{STEPS[step].subtitle}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              {STEPS[step].options.map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => selectOption(STEPS[step].key, opt.label)}
                  className="group p-5 rounded-2xl bg-[#161616] border border-neutral-800/90 hover:border-[#B38B45] hover:bg-[#1B1710] text-left transition-all flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-base font-medium text-neutral-100 group-hover:text-[#E8CC8C] transition">
                      {opt.label}
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">{opt.tag}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-neutral-600 group-hover:text-[#D4AF6A] group-hover:translate-x-1 transition-all shrink-0" />
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="contact-step"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <h3 className="font-[family-name:var(--font-serif)] text-2xl sm:text-3xl md:text-4xl text-white font-medium">
                Where should we share your factory-direct quote?
              </h3>
              <p className="text-sm text-neutral-400 mt-1">
                Includes a complimentary 3D concept session and an invitation to tour our Bengaluru production plant.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <input
                required
                placeholder="Your Full Name"
                value={contact.name}
                onChange={(e) => setContact({ ...contact, name: e.target.value })}
                className="w-full p-4 rounded-xl bg-[#161616] border border-neutral-800 focus:border-[#B38B45] outline-none text-white placeholder:text-neutral-500 text-sm"
              />
              <input
                required
                type="tel"
                placeholder="WhatsApp / Mobile Number"
                value={contact.phone}
                onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                className="w-full p-4 rounded-xl bg-[#161616] border border-neutral-800 focus:border-[#B38B45] outline-none text-white placeholder:text-neutral-500 text-sm"
              />
            </div>

            <input
              placeholder="Project / Locality (e.g., Sarjapur Road, Prestige Lakeside, Whitefield)"
              value={contact.location}
              onChange={(e) => setContact({ ...contact, location: e.target.value })}
              className="w-full p-4 rounded-xl bg-[#161616] border border-neutral-800 focus:border-[#B38B45] outline-none text-white placeholder:text-neutral-500 text-sm"
            />

            <button
              disabled={loading}
              type="submit"
              className="w-full py-4 rounded-xl gold-btn font-semibold tracking-wide text-sm flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? "Preparing Your Custom Brief..." : "Unlock My Factory-Direct Estimate"}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
            <p className="text-[11px] text-center text-neutral-500">
              100% private. Zero third-party telemarketing. Direct conversation with Dhamu Interiors.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
