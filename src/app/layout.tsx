import type { Metadata } from "next";
// Inter, bundled with the site (no Google call), matching the Facebook page.
import "@fontsource-variable/inter";
import "./globals.css";


export const metadata: Metadata = {
  title: "Timewalker Inc.",
  description: "Design. Build. Brand. Document. A Florida-based design and construction management firm.",
  keywords: "design-build, construction management, screen printing, apparel, media, Florida",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-full flex flex-col bg-paper text-ink">{children}</body>
    </html>
  );
}