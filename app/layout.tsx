import { ThemeProvider } from "@/components/ui/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Caveat, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: ["400"],
  style: ["normal", "italic"],
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "GM IT Solution — Software & Digital Engineering Agency",
  description:
    "100+ projects delivered across Web Platforms, Mobile Apps, UI/UX Design, and Business Automation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full antialiased",
        plusJakarta.variable,
        instrumentSerif.variable,
        caveat.variable,
      )}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-white text-[#4B5563]"
        style={{ fontFamily: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif' }}
      >
        <TooltipProvider>
          <ThemeProvider>{children}</ThemeProvider>
          <Toaster />
        </TooltipProvider>
      </body>
    </html>
  );
}
