import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://jpsmartsolutions.com"),
  title: { default: "JP Smart Solutions Ltd | Power Systems, Engineering & Training", template: "%s | JP Smart Solutions Ltd" },
  description: "JP Smart Solutions Ltd provides power system design, analysis, protection, engineering project development, technical procurement, technical services and practical online engineering training in Nigeria.",
  alternates: { canonical: "https://jpsmartsolutions.com" },
  openGraph: { type: "website", siteName: "JP Smart Solutions Ltd", url: "https://jpsmartsolutions.com", title: "JP Smart Solutions Ltd | Engineering & Training", description: "Power systems engineering, technical services and practical engineering training." }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
