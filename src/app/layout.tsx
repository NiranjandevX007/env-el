import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { IoTProvider } from "../context/IoTContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GasGuard AI – Environmental Gas Risk Monitoring System",
  description: "Next-generation Industrial IoT Environmental Gas Risk Monitoring Platform. Real-time gas telemetry, Gas Risk Index (GRI) tracking, ThingSpeak API integrations, and AI predictive insights.",
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#020204] text-[#f0f4f8] overflow-x-hidden`}
      >
        <div className="scanlines" />
        <IoTProvider>
          {children}
        </IoTProvider>
      </body>
    </html>
  );
}
