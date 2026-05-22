import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";



export const metadata: Metadata = {
  title: 'Funngro | Teen Jobs, Internships, and Earning Opportunities in India',
  description: 'Funngro is India\'s leading student earning platform. Discover internships for teenagers, online jobs for students, and freelance teen jobs to gain work experience.',
  keywords: ["teen jobs India, internship for teenagers, earn money as a student, student earning platform, teen freelancing India, online jobs for students"],
  openGraph: {
    "title": "Funngro | Teen Jobs & Internships",
    "description": "Funngro connects teenagers with real-world work opportunities.",
    "type": "website"
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
