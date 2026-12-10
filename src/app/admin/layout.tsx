import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bookings Dashboard | Dhamu Interiors",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
