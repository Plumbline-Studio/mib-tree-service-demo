import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Other ideas · Home Base",
  description: "Sample setups. All data is made up.",
  robots: { index: false, follow: false },
};

export default function SetupsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
