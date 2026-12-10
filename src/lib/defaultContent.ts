export interface PortfolioItem {
  id: string;
  title: string;
  category: "Full Home" | "Modular Kitchen" | "Wardrobes" | "Living Room";
  location: string;
  mediaType: "image" | "video";
  mediaUrl: string;
  highlight: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  project: string;
  quote: string;
  rating: number;
}

export interface SiteContentData {
  heroTagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroVideoUrl: string;
  projectsDelivered: string;
  deliveryDays: string;
  warrantyYears: string;
  costSavings: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  gbpUrl: string;
  portfolio: PortfolioItem[];
  testimonials: TestimonialItem[];
}

export const DEFAULT_SITE_CONTENT: SiteContentData = {
  heroTagline: "In-House Production Plant • Bengaluru",
  heroHeadline: "Factory-Direct Luxury Interiors. Zero Middlemen.",
  heroSubheadline:
    "Every cabinet, wardrobe, and bespoke finish is crafted inside our own Bengaluru production plant—eliminating broker & warehouse markups so you get higher standards at 25–30% lower cost.",
  heroVideoUrl: "/videos/hero-delivery.mp4",
  projectsDelivered: "250+",
  deliveryDays: "45 Days",
  warrantyYears: "10 Years",
  costSavings: "25–30%",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "hello@dhamuinteriors.com",
  address: "Dhamu Interiors, Sarjapur / Bengaluru, Karnataka",
  gbpUrl:
    "https://www.google.com/maps/place/DHAMU+INTERIORS/@12.8700424,77.7507824,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae738623bf8003:0xb20868212168648e!8m2!3d12.8700424!4d77.7507824!16s%2Fg%2F11z9bxgc6x",
  portfolio: [
    {
      id: "p1",
      title: "Obsidian & Brass Island Kitchen",
      category: "Modular Kitchen",
      location: "Sarjapur Road, Bengaluru",
      mediaType: "image",
      mediaUrl:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      highlight: "BWP Marine Ply • German Soft-Close • Delivered in 32 Days",
    },
    {
      id: "p2",
      title: "3 BHK Contemporary Gold-Accent Residence",
      category: "Full Home",
      location: "Whitefield, Bengaluru",
      mediaType: "image",
      mediaUrl:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      highlight: "Factory-Pressed Acrylic • Saved ₹3.4L vs Aggregators",
    },
    {
      id: "p3",
      title: "Floor-to-Ceiling Fluted Glass Wardrobe",
      category: "Wardrobes",
      location: "Electronic City, Bengaluru",
      mediaType: "image",
      mediaUrl:
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
      highlight: "Sensor Profile Lighting • Zero-Joint Edge Banding",
    },
    {
      id: "p4",
      title: "Minimalist Marble & Veneer Living Lounge",
      category: "Living Room",
      location: "Bellandur, Bengaluru",
      mediaType: "image",
      mediaUrl:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      highlight: "Custom TV Console • Acoustic Fluted Panelling",
    },
  ],
  testimonials: [
    {
      id: "t1",
      name: "Karthik & Sneha R.",
      project: "3 BHK Full Home • Sarjapur",
      quote:
        "We visited their production plant before signing. Seeing the raw BWP ply and German edge-banding machines gave us total confidence—and their quote was ₹2.8 Lakhs lower than big-name brands.",
      rating: 5,
    },
    {
      id: "t2",
      name: "Arvind Menon",
      project: "Villa Modular Kitchen & Wardrobes • Whitefield",
      quote:
        "Zero follow-up stress. Because they manufacture everything in-house, there were no vendor excuses. Handover happened 3 days ahead of schedule with showroom-grade finishing.",
      rating: 5,
    },
    {
      id: "t3",
      name: "Priya Deshmukh",
      project: "2 BHK Turnkey Interiors • HSR Layout",
      quote:
        "Every hinge, groove, and laminate alignment is spotless. Dhamu Interiors feels like a boutique design studio backed by serious factory precision.",
      rating: 5,
    },
  ],
};
