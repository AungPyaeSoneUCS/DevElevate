import type { Metadata } from "next";
import "./globals.css";
import { getSetting } from "@/lib/settings";

export async function generateMetadata(): Promise<Metadata> {
  const name = getSetting("site_name", "DevElevate");
  const tagline = getSetting("site_tagline", "Learn. Build. Get hired.");

  return {
    title: { default: `${name} — ${tagline}`, template: `%s | ${name}` },
    description: `${name} is a focused learning and career platform with roadmaps, notes, quizzes and a community.`,
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
