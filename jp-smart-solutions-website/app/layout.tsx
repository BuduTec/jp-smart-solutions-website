import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://jpsmartsolutions.example"),
  title: {
    default: "JP Smart Solutions Ltd | Engineering & Technical Training",
    template: "%s | JP Smart Solutions Ltd"
  },
  description:
    "JP Smart Solutions Ltd provides power system engineering, electrical and instrumentation services, technical procurement, project support and practical online engineering training from Port Harcourt, Nigeria.",
  keywords: [
    "JP Smart Solutions Ltd",
    "power system engineering Port Harcourt",
    "ETAP training Nigeria",
    "power system analysis",
    "power system protection",
    "engineering training Nigeria",
    "electrical instrumentation Port Harcourt",
    "engineering consultant Port Harcourt"
  ],
  openGraph: {
    title: "JP Smart Solutions Ltd",
    description: "Engineering solutions and practical professional training.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}