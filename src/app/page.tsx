import LandingClient from "@/components/LandingClient";
import { connectDB } from "@/lib/mongodb";
import { SiteContent } from "@/models/SiteContent";
import { DEFAULT_SITE_CONTENT, SiteContentData } from "@/lib/defaultContent";

export const dynamic = "force-dynamic";

async function getSiteContent(): Promise<SiteContentData> {
  try {
    const db = await connectDB();
    if (!db) return DEFAULT_SITE_CONTENT;
    const doc = await SiteContent.findOne().lean();
    if (!doc) return DEFAULT_SITE_CONTENT;
    return JSON.parse(JSON.stringify({ ...DEFAULT_SITE_CONTENT, ...doc }));
  } catch {
    return DEFAULT_SITE_CONTENT;
  }
}

export default async function HomePage() {
  const content = await getSiteContent();
  return <LandingClient content={content} />;
}
