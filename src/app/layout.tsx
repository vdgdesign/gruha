import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Serif } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexSerif = IBM_Plex_Serif({
  variable: "--font-ibm-plex-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Gruha — The shared OS for your remodel",
  description:
    "Organize bills, timelines, and communication between every stakeholder in your construction project — architect, designer, contractor, homeowner, and suppliers.",
  openGraph: {
    title: "Gruha — The shared OS for your remodel",
    description:
      "Nothing falls through the cracks. One place for your entire remodel team.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${ibmPlexSerif.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
