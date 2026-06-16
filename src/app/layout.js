import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/prismicio";
import { SiteHeader } from "@/components/site/site-header";
import "./globals.css";

export const metadata = {
  title: "click - Button interactions for React",
  description:
    "A curated gallery of React, Tailwind, and GSAP button components.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-paper text-coal">
        <SiteHeader />
        {children}
        <PrismicPreview repositoryName={repositoryName} />
      </body>
    </html>
  );
}
