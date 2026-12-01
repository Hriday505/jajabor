import type { Metadata } from "next";
import { Geist, Lora, Oswald } from "next/font/google";
import { Preloader } from "@/app/components/preloader/preloader";
import "./globals.css";
import { siteConfig } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  // alternates: { canonical: "/" },
  title: {
    default:
      "Darjeeling, Kalimpong & Sikkim Tour Packages from Kolkata | Jajabor",
    template: `%s | ${siteConfig.name}`,
  },

  description: siteConfig.description,

  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    url: siteConfig.url,
    locale: "en_IN",
    images: [
      { url: "/og.png", width: 1200, height: 630, alt: siteConfig.name },
    ],
  },
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${lora.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col sr-only:focus-within:not-sr-only">
        <Preloader>{children}</Preloader>
      </body>
    </html>
  );
}
