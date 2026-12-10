import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Master Vault | Private CMS",
  robots: { index: false, follow: false },
};

export default function MasterVaultLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
