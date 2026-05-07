import type { Metadata } from "next";
import { Fraunces, Inter_Tight } from "next/font/google";
import "./globals.css";
import { JsonLd } from "./json-ld";

const fontDisplay = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK", "opsz"],
});

const fontBody = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter-tight",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gwcontractors.ca"),
  title: {
    default: "General West Contractors — Toronto Renovations & General Contracting",
    template: "%s · General West Contractors",
  },
  description:
    "Toronto's trusted general contractor since 2016. Bathroom renovations, decks, fencing, flooring, staircases, drywall, and tile across the GTA. Licensed & insured.",
  applicationName: "General West Contractors",
  keywords: [
    "Toronto general contractor",
    "Toronto renovations",
    "GTA contractor",
    "bathroom renovation Toronto",
    "deck building Toronto",
    "fence builder Toronto",
    "Etobicoke contractor",
    "Mississauga contractor",
    "Brampton contractor",
    "Vaughan contractor",
    "Scarborough contractor",
  ],
  authors: [{ name: "General West Contractors" }],
  openGraph: {
    title: "General West Contractors — Toronto Renovations",
    description:
      "Toronto's trusted general contractor since 2016. Decks, bathrooms, staircases, and full home renovations across the GTA.",
    type: "website",
    locale: "en_CA",
    siteName: "General West Contractors",
    url: "https://gwcontractors.ca",
  },
  twitter: {
    card: "summary_large_image",
    title: "General West Contractors — Toronto Renovations",
    description: "Toronto's trusted general contractor since 2016.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fontDisplay.variable} ${fontBody.variable}`}>
      <body>
        {children}
        <JsonLd />
      </body>
    </html>
  );
}
