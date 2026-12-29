import type { Metadata } from "next";
import { Playfair_Display, Raleway, Source_Code_Pro } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageTransitionProvider } from "@/components/ui/page-transition";
import { siteContent } from "@/data/site-content";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-playfair",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-raleway",
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-source-code-pro",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: siteContent.brand.name,
    template: `%s | ${siteContent.brand.name}`,
  },
  description:
    siteContent.brand.metaDescription ||
    `${siteContent.brand.name} — Criminal Defense & Cyber Crime Litigation.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${raleway.variable} ${sourceCodePro.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary selection:text-light-on-primary-container">
        <PageTransitionProvider>
          <Header />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
        </PageTransitionProvider>
      </body>
    </html>
  );
}
