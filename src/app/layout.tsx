import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Holy Spirit Catholic Church | Kubwa byazhin Across, Abuja",
  description:
    "Official website of Holy Spirit Catholic Church, Kubwa byazhin Across, Catholic Archdiocese of Abuja. Parish Priest: Rev. Fr. Leo Kor.",
  icons: {
    icon: "/church.ico",
    shortcut: "/church.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-[#FAF9F6] font-sans text-slate-900 antialiased selection:bg-[#8B1E1E] selection:text-white">
        {children}
      </body>
    </html>
  );
}