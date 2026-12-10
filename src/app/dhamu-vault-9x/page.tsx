"use client";

import { useEffect, useState } from "react";
import { Shield, Save, Plus, Trash2, CheckCircle2 } from "lucide-react";
import type { SiteContentData, PortfolioItem, TestimonialItem } from "@/lib/defaultContent";
import { DEFAULT_SITE_CONTENT } from "@/lib/defaultContent";

export default function MasterVaultCMS() {
  const [authorized, setAuthorized] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [content, setContent] = useState<SiteContentData>(DEFAULT_SITE_CONTENT);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/auth/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: "master", passcode }),
    });
    if (res.ok) {
      setAuthorized(true);
    } else {
      setError("Invalid Master Vault passcode");
    }
  };

  useEffect(() => {
    if (!authorized) return;
    fetch("/api/content")
      .then((r) => r.json())
      .then((data) => setContent({ ...DEFAULT_SITE_CONTENT, ...data }));
  }, [authorized]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } finally {
      setSaving(false);
    }
  };

  const addPortfolio = () => {
    const newItem: PortfolioItem = {
      id: `p_${Date.now()}`,
      title: "New Delivered Project",
      category: "Full Home",
      location: "Bengaluru",
      mediaType: "image",
      mediaUrl: "",
      highlight: "Factory-Direct Finish",
    };
    setContent({ ...content, portfolio: [newItem, ...content.portfolio] });
  };

  const updatePortfolio = (idx: number, field: keyof PortfolioItem, value: string) => {
    const updated = [...content.portfolio];
    updated[idx] = { ...updated[idx], [field]: value } as PortfolioItem;
    setContent({ ...content, portfolio: updated });
  };

  const removePortfolio = (idx: number) => {
    setContent({
      ...content,
      portfolio: content.portfolio.filter((_, i) => i !== idx),
    });
  };

  const addTestimonial = () => {
    const newT: TestimonialItem = {
      id: `t_${Date.now()}`,
      name: "Client Name",
      project: "3 BHK Full Home • Bengaluru",
      quote: "Amazing factory finish and timely delivery.",
      rating: 5,
    };
    setContent({ ...content, testimonials: [newT, ...content.testimonials] });
  };

  const updateTestimonial = (idx: number, field: keyof TestimonialItem, value: string | number) => {
    const updated = [...content.testimonials];
    updated[idx] = { ...updated[idx], [field]: value } as TestimonialItem;
    setContent({ ...content, testimonials: updated });
  };

  const removeTestimonial = (idx: number) => {
    setContent({
      ...content,
      testimonials: content.testimonials.filter((_, i) => i !== idx),
    });
  };

  if (!authorized) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center p-6">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md p-8 rounded-3xl bg-[#111111] gold-border-glow space-y-5"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#1A150C] border border-[#B38B45]/40 flex items-center justify-center">
            <Shield className="w-5 h-5 text-[#D4AF6A]" />
          </div>
          <div>
            <h1 className="font-[family-name:var(--font-serif)] text-3xl text-[#E8CC8C]">
              Master Content Vault
            </h1>
            <p className="text-xs text-neutral-500 mt-1">
              Unlisted • Blocked from Search Bots • Full Site Control
            </p>
          </div>
          <input
            type="password"
            required
            placeholder="Enter Master Vault Passcode"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            className="w-full p-4 rounded-xl bg-[#181818] border border-neutral-800 focus:border-[#B38B45] outline-none text-white text-sm"
          />
          {error && <p className="text-xs text-red-400">{error}</p>}
          <button type="submit" className="w-full py-3.5 rounded-xl gold-btn font-semibold text-sm">
            Enter Master Control
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] text-white p-6 md:p-10">
      <form onSubmit={handleSave} className="max-w-5xl mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-6">
          <div>
            <h1 className="font-[family-name:var(--font-serif)] text-3xl md:text-4xl text-[#E8CC8C]">
              Master Content Control
            </h1>
            <p className="text-xs text-neutral-400 mt-1">
              All changes publish instantly to the live Dhamu Interiors website.
            </p>
          </div>
          <button
            disabled={saving}
            type="submit"
            className="gold-btn px-7 py-3.5 rounded-full font-semibold text-sm flex items-center gap-2 self-start"
          >
            {saved ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            {saving ? "Publishing..." : saved ? "Published Live!" : "Publish Changes"}
          </button>
        </div>

        {/* Hero & Media */}
        <section className="p-7 rounded-2xl bg-[#111111] border border-neutral-800 space-y-4">
          <h2 className="text-sm uppercase tracking-[0.2em] text-[#D4AF6A] mb-2">Hero & Background Video</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Hero Badge Tagline</label>
              <input
                value={content.heroTagline}
                onChange={(e) => setContent({ ...content, heroTagline: e.target.value })}
                className="w-full p-3 rounded-xl bg-[#181818] border border-neutral-800 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">
                Hero Delivery Video URL (Cloudflare R2 / Cloudinary / /videos/hero-delivery.mp4)
              </label>
              <input
                value={content.heroVideoUrl}
                onChange={(e) => setContent({ ...content, heroVideoUrl: e.target.value })}
                className="w-full p-3 rounded-xl bg-[#181818] border border-neutral-800 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-neutral-400 block mb-1">Hero Headline</label>
            <input
              value={content.heroHeadline}
              onChange={(e) => setContent({ ...content, heroHeadline: e.target.value })}
              className="w-full p-3 rounded-xl bg-[#181818] border border-neutral-800 text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-neutral-400 block mb-1">Hero Subheadline</label>
            <textarea
              rows={2}
              value={content.heroSubheadline}
              onChange={(e) => setContent({ ...content, heroSubheadline: e.target.value })}
              className="w-full p-3 rounded-xl bg-[#181818] border border-neutral-800 text-sm"
            />
          </div>
        </section>

        {/* Trust Metrics & Contact */}
        <section className="p-7 rounded-2xl bg-[#111111] border border-neutral-800 space-y-4">
          <h2 className="text-sm uppercase tracking-[0.2em] text-[#D4AF6A] mb-2">Metrics & GBP Contact Info</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Projects Delivered</label>
              <input
                value={content.projectsDelivered}
                onChange={(e) => setContent({ ...content, projectsDelivered: e.target.value })}
                className="w-full p-3 rounded-xl bg-[#181818] border border-neutral-800 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Cost Savings</label>
              <input
                value={content.costSavings}
                onChange={(e) => setContent({ ...content, costSavings: e.target.value })}
                className="w-full p-3 rounded-xl bg-[#181818] border border-neutral-800 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Move-In Guarantee</label>
              <input
                value={content.deliveryDays}
                onChange={(e) => setContent({ ...content, deliveryDays: e.target.value })}
                className="w-full p-3 rounded-xl bg-[#181818] border border-neutral-800 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Warranty</label>
              <input
                value={content.warrantyYears}
                onChange={(e) => setContent({ ...content, warrantyYears: e.target.value })}
                className="w-full p-3 rounded-xl bg-[#181818] border border-neutral-800 text-sm"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Phone Number</label>
              <input
                value={content.phone}
                onChange={(e) => setContent({ ...content, phone: e.target.value })}
                className="w-full p-3 rounded-xl bg-[#181818] border border-neutral-800 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">WhatsApp (Digits only, e.g. 919876543210)</label>
              <input
                value={content.whatsapp}
                onChange={(e) => setContent({ ...content, whatsapp: e.target.value })}
                className="w-full p-3 rounded-xl bg-[#181818] border border-neutral-800 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Address</label>
              <input
                value={content.address}
                onChange={(e) => setContent({ ...content, address: e.target.value })}
                className="w-full p-3 rounded-xl bg-[#181818] border border-neutral-800 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-neutral-400 block mb-1">Google Business Profile URL</label>
              <input
                value={content.gbpUrl}
                onChange={(e) => setContent({ ...content, gbpUrl: e.target.value })}
                className="w-full p-3 rounded-xl bg-[#181818] border border-neutral-800 text-sm"
              />
            </div>
          </div>
        </section>

        {/* Portfolio Media Manager */}
        <section className="p-7 rounded-2xl bg-[#111111] border border-neutral-800 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm uppercase tracking-[0.2em] text-[#D4AF6A]">
              Portfolio Photos & Delivery Videos
            </h2>
            <button
              type="button"
              onClick={addPortfolio}
              className="px-4 py-2 rounded-xl bg-[#1C160C] border border-[#B38B45]/40 text-xs text-[#E8CC8C] flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> Add Project
            </button>
          </div>

          <div className="space-y-4">
            {content.portfolio.map((item, idx) => (
              <div key={item.id} className="p-5 rounded-xl bg-[#171717] border border-neutral-800 space-y-3">
                <div className="grid sm:grid-cols-3 gap-3">
                  <input
                    placeholder="Project Title"
                    value={item.title}
                    onChange={(e) => updatePortfolio(idx, "title", e.target.value)}
                    className="p-2.5 rounded-lg bg-[#101010] border border-neutral-800 text-sm"
                  />
                  <select
                    value={item.category}
                    onChange={(e) => updatePortfolio(idx, "category", e.target.value)}
                    className="p-2.5 rounded-lg bg-[#101010] border border-neutral-800 text-sm"
                  >
                    <option value="Full Home">Full Home</option>
                    <option value="Modular Kitchen">Modular Kitchen</option>
                    <option value="Wardrobes">Wardrobes</option>
                    <option value="Living Room">Living Room</option>
                  </select>
                  <input
                    placeholder="Location"
                    value={item.location}
                    onChange={(e) => updatePortfolio(idx, "location", e.target.value)}
                    className="p-2.5 rounded-lg bg-[#101010] border border-neutral-800 text-sm"
                  />
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                  <select
                    value={item.mediaType}
                    onChange={(e) => updatePortfolio(idx, "mediaType", e.target.value)}
                    className="p-2.5 rounded-lg bg-[#101010] border border-neutral-800 text-sm"
                  >
                    <option value="image">Image URL</option>
                    <option value="video">Video URL (.mp4)</option>
                  </select>
                  <input
                    placeholder="Media URL (Cloudflare R2 / Cloudinary)"
                    value={item.mediaUrl}
                    onChange={(e) => updatePortfolio(idx, "mediaUrl", e.target.value)}
                    className="sm:col-span-2 p-2.5 rounded-lg bg-[#101010] border border-neutral-800 text-sm"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <input
                    placeholder="Highlight note (e.g. Delivered in 35 Days • Saved ₹2.5L)"
                    value={item.highlight}
                    onChange={(e) => updatePortfolio(idx, "highlight", e.target.value)}
                    className="flex-1 p-2.5 rounded-lg bg-[#101010] border border-neutral-800 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => removePortfolio(idx)}
                    className="p-2.5 rounded-lg text-neutral-500 hover:text-red-400 bg-[#101010]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials Manager */}
        <section className="p-7 rounded-2xl bg-[#111111] border border-neutral-800 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm uppercase tracking-[0.2em] text-[#D4AF6A]">Client Testimonials</h2>
            <button
              type="button"
              onClick={addTestimonial}
              className="px-4 py-2 rounded-xl bg-[#1C160C] border border-[#B38B45]/40 text-xs text-[#E8CC8C] flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> Add Review
            </button>
          </div>
          <div className="space-y-4">
            {content.testimonials.map((t, idx) => (
              <div key={t.id} className="p-5 rounded-xl bg-[#171717] border border-neutral-800 space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    placeholder="Client Name"
                    value={t.name}
                    onChange={(e) => updateTestimonial(idx, "name", e.target.value)}
                    className="p-2.5 rounded-lg bg-[#101010] border border-neutral-800 text-sm"
                  />
                  <input
                    placeholder="Project Details"
                    value={t.project}
                    onChange={(e) => updateTestimonial(idx, "project", e.target.value)}
                    className="p-2.5 rounded-lg bg-[#101010] border border-neutral-800 text-sm"
                  />
                </div>
                <div className="flex items-start gap-3">
                  <textarea
                    rows={2}
                    placeholder="Review Quote"
                    value={t.quote}
                    onChange={(e) => updateTestimonial(idx, "quote", e.target.value)}
                    className="flex-1 p-2.5 rounded-lg bg-[#101010] border border-neutral-800 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => removeTestimonial(idx)}
                    className="p-2.5 rounded-lg text-neutral-500 hover:text-red-400 bg-[#101010]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </form>
    </div>
  );
}
