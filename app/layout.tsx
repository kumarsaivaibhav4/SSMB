import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VidConf - Professional Video Conferencing",
  description: "Professional video conferencing platform with HD quality and easy-to-use controls",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://vidconf.app",
    siteName: "VidConf",
    title: "VidConf - Professional Video Conferencing",
    description: "Professional video conferencing platform with HD quality and easy-to-use controls",
  },
  twitter: {
    card: "summary_large_image",
    title: "VidConf - Professional Video Conferencing",
    description: "Professional video conferencing platform with HD quality and easy-to-use controls",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
