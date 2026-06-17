import { PrismicPreview } from "@prismicio/next";
import localFont from "next/font/local";
import { repositoryName } from "@/prismicio";
import { Navbar } from "@/components/site/navbar";
import "./globals.css";

const saans = localFont({
  src: [
    {
      path: "../../public/fonts/Saans-TRIAL-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Saans-TRIAL-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Saans-TRIAL-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-saans",
});

const saansMono = localFont({
  src: "../../public/fonts/SaansMono-TRIAL-Regular.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-saans-mono",
});

export const metadata = {
  title: "click - Button interactions for React",
  description:
    "A curated gallery of React, Tailwind, and GSAP button components.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${saans.variable} ${saansMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper text-coal">
        <Navbar />
        {children}
        <PrismicPreview repositoryName={repositoryName} />
      </body>
    </html>
  );
}
