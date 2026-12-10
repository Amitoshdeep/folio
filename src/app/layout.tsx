import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://amitosh.site"),

  title: {
    default: "Amitoshdeep Singh",
    template: "%s | Amitoshdeep Singh",
  },

  description:
    "Infrastructure & Application Developer. I build developer tools, web applications and explore the infrastructure that powers them.",

  authors: [{ name: "Amitoshdeep Singh" }],
  creator: "Amitoshdeep Singh",

  keywords: [
    "Amitoshdeep Singh",
    "Backend Developer",
    "Infrastructure Developer",
    "Full Stack Developer",
    "Software Developer",
    "Portfolio",
  ],

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://amitosh.site",
    siteName: "Amitoshdeep Singh",
    title: "Amitoshdeep Singh",
    description:
      "Building developer tools, web applications and exploring infrastructure.",
  },

  twitter: {
    card: "summary",
    title: "Amitoshdeep Singh",
    description:
      "Building developer tools, web applications and exploring infrastructure.",
  },

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    types: {
      "application/rss+xml": [
        {
          url: "https://www.amitosh.site/feed.xml",
          title: "Amitoshdeep Singh — RSS Feed",
        },
      ],
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
