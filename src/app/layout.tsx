import type { Metadata } from "next";
import { DM_Serif_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: ["400"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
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
      <body className={`${dmSerif.variable} ${jetbrains.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
