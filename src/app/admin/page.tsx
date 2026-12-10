"use client";

import { useEffect, useState } from "react";
import { Lock, Phone, MessageCircle, RefreshCw, Search, Trash2 } from "lucide-react";

interface LeadItem {
  _id: string;
  name: string;
  phone: string;
  location: string;
  propertyType: string;
  scope: string;
  stylePreference?: string;
  timeline: string;
  budget: string;
  status: string;
  createdAt: string;
}

const STATUSES = ["New", "Contacted", "Site Visit", "Closed"];

export default function BookingsAdminPage() {
  const [authorized, setAuthorized] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [leads, setLeads] = useState<LeadItem[]>([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/auth/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: "admin", passcode }),
    });
    if (res.ok) {
      setAuthorized(true);
    } else {
      setError("Incorrect passcode");
    }
  };

  const loadLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/leads");
      const data = await res.json();
      setLeads(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authorized) loadLeads();
  }, [authorized]);

  const updateStatus = async (id: string, status: string) => {
    await fetch("/api/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    loadLeads();
  };

  const deleteLead = async (id: string) => {
    if (!confirm("Delete this booking permanently?")) return;
    await fetch("/api/leads", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    loadLeads();
  };

  if (!authorized) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center p-6">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md p-8 rounded-3xl bg-[#111111] gold-border-glow space-y-5"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#1A150C] border border-[#B38B45]/40 flex items-center justify-center">
            <Lock className="w-5 h-5 text-[#D4AF6A]" />
          </div>
          <div>
            <h1 className="font-[family-name:var(--font-serif)] text-3xl text-[#E8CC8C]">
              Bookings Dashboard
            </h1>
            <p className="text-xs text-neutral-400 mt-1">Dhamu Interiors • Staff Access</p>
          </div>
          <input
            type="password"
            required
            placeholder="Enter Admin Passcode"
            value={passcode}
            onChange={(e) => setPasscode(e.target.value)}
            className="w-full p-4 rounded-xl bg-[#181818] border border-neutral-800 focus:border-[#B38B45] outline-none text-white text-sm"
          />
          {error && <p className="text-xs text-red-400">{error}</p>}
          <button type="submit" className="w-full py-3.5 rounded-xl gold-btn font-semibold text-sm">
            Unlock Bookings
          </button>
        </form>
      </div>
    );
  }

  const visibleLeads = leads.filter((l) => {
    const matchesStatus = filter === "All" || l.status === filter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      l.name.toLowerCase().includes(q) ||
      l.phone.toLowerCase().includes(q) ||
      (l.location || "").toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#080808] text-white p-6 md:p-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-[family-name:var(--font-serif)] text-3xl md:text-4xl text-[#E8CC8C]">
              Dhamu Interiors — Client Bookings
            </h1>
            <p className="text-xs text-neutral-400 mt-1">
              Total Leads: {leads.length} • New: {leads.filter((l) => l.status === "New").length}
            </p>
          </div>
          <button
            onClick={loadLeads}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#141414] border border-neutral-800 hover:border-[#B38B45] text-xs uppercase tracking-wider text-[#D4AF6A]"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between mb-6">
          <div className="flex flex-wrap gap-2">
            {["All", ...STATUSES].map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider ${
                  filter === s
                    ? "bg-[#B38B45] text-black font-semibold"
                    : "bg-[#141414] text-neutral-400 border border-neutral-800"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
            <input
              placeholder="Search name, phone, area..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#141414] border border-neutral-800 text-xs text-white outline-none focus:border-[#B38B45]"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-2xl border border-neutral-800 bg-[#0E0E0E]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#151515] text-[#D4AF6A] text-[11px] uppercase tracking-wider">
              <tr>
                <th className="p-4">Client & Location</th>
                <th className="p-4">Contact</th>
                <th className="p-4">Space & Scope</th>
                <th className="p-4">Budget & Timeline</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/80">
              {visibleLeads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-10 text-center text-neutral-500">
                    No bookings found yet.
                  </td>
                </tr>
              ) : (
                visibleLeads.map((lead) => (
                  <tr key={lead._id} className="hover:bg-[#141414] transition">
                    <td className="p-4">
                      <p className="font-medium text-white">{lead.name}</p>
                      <p className="text-xs text-neutral-500">{lead.location || "Bengaluru"}</p>
                    </td>
                    <td className="p-4">
                      <p className="text-[#E8CC8C] font-medium">{lead.phone}</p>
                      <div className="flex gap-3 mt-1">
                        <a href={`tel:${lead.phone}`} className="text-[11px] text-neutral-400 hover:text-white flex items-center gap-1">
                          <Phone className="w-3 h-3" /> Call
                        </a>
                        <a
                          href={`https://wa.me/${lead.phone.replace(/\D/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] text-[#D4AF6A] hover:underline flex items-center gap-1"
                        >
                          <MessageCircle className="w-3 h-3" /> WhatsApp
                        </a>
                      </div>
                    </td>
                    <td className="p-4">
                      <p className="text-neutral-200">{lead.propertyType}</p>
                      <p className="text-xs text-neutral-400">{lead.scope}</p>
                      {lead.stylePreference && (
                        <p className="text-[11px] text-[#B38B45] mt-0.5">{lead.stylePreference}</p>
                      )}
                    </td>
                    <td className="p-4">
                      <p className="text-neutral-200">{lead.budget}</p>
                      <p className="text-xs text-neutral-400">{lead.timeline}</p>
                    </td>
                    <td className="p-4">
                      <select
                        value={lead.status}
                        onChange={(e) => updateStatus(lead._id, e.target.value)}
                        className="bg-[#1A1A1A] border border-neutral-700 rounded-lg px-3 py-1.5 text-xs text-white focus:border-[#B38B45] outline-none"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => deleteLead(lead._id)}
                        className="p-2 rounded-lg text-neutral-500 hover:text-red-400 hover:bg-red-950/30 transition"
                        title="Delete booking"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
