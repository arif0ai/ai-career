import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "AI CAREER – Advance Your Career",
  description:
    "AI-powered platform that generates a personalized, professionally formatted PDF cover letter and tailored resume from any job description.",
  keywords: [
    "AI CAREER",
    "AI resume",
    "cover letter generator",
    "job application",
    "career assistant",
    "tailored resume",
  ],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "AI CAREER – Advance Your Career",
    description:
      "Upload your resume, paste any job description, and let AI forge a professional, tailored PDF in seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${orbitron.variable} antialiased`}
        style={{ background: "transparent", color: "#e2e8f0" }}
      >
        {children}
      </body>
    </html>
  );
}