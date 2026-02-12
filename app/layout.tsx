import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { TerminalFooter } from "@/components/terminal-footer";
import { TerminalHeader } from "@/components/terminal-header";
import { TooltipProvider } from "@/components/ui/tooltip";
import { siteConfig } from "@/lib/site";
import "@/styles/globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: "website",
    url: siteConfig.url,
    images: [{ url: `/og?title=${encodeURIComponent(siteConfig.name)}` }]
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [`/og?title=${encodeURIComponent(siteConfig.name)}`]
  },
  alternates: {
    canonical: siteConfig.url
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className={jetbrainsMono.variable}>
        <TooltipProvider>
          <div className="flex min-h-screen flex-col">
            <TerminalHeader />
            <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">{children}</main>
            <TerminalFooter />
          </div>
        </TooltipProvider>
      </body>
    </html>
  );
}
