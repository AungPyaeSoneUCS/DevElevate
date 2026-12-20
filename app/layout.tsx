import type { Metadata } from "next";
import "./globals.css";
import ServiceWorkerCleanup from "@/components/ServiceWorkerCleanup";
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
  // Browser extensions (for example CRX Launcher) can inject attributes onto
  // <html> or <body> before React hydrates. Suppress only those one-level
  // attribute warnings; child elements are still checked normally.
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <ServiceWorkerCleanup />
        {children}
      </body>
    </html>
  );
}
