import type { Metadata } from "next";
import { Geist, Lora, Oswald } from "next/font/google";
import { Preloader } from "@/app/components/preloader/preloader";
import "./globals.css";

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
  title: {
    default: "Jajabor — Travel that feels like you",
    template: "%s | Jajabor",
  },
  description:
    "Personal, AI-assisted journeys designed by travel experts around your pace, taste, and budget.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${lora.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Preloader>{children}</Preloader>
      </body>
    </html>
  );
}
