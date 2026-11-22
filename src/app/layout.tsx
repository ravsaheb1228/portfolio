import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ravsaheb Khairnar | UI/UX Designer & Software Developer",
    template: "%s | Ravsaheb Khairnar",
  },
  description:
    "Designing digital experiences and engineering powerful business software solutions. Full-stack development, UI/UX architecture, enterprise dashboards, and custom business applications.",
  keywords: [
    "Ravsaheb Khairnar",
    "UI/UX Designer",
    "Frontend Developer",
    "Full-Stack Developer",
    "Next.js Developer",
    "Enterprise Software Solutions",
    "React Developer",
    "TypeScript",
    "Tailwind CSS",
    "Software Consultant Mumbai",
  ],
  authors: [{ name: "Ravsaheb Khairnar" }],
  creator: "Ravsaheb Khairnar",
  metadataBase: new URL("https://ravsahebkhairnar.dev"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ravsahebkhairnar.dev",
    title: "Ravsaheb Khairnar | UI/UX Designer & Software Developer",
    description:
      "Designing digital experiences and engineering powerful business software solutions.",
    siteName: "Ravsaheb Khairnar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ravsaheb Khairnar | UI/UX Designer & Software Developer",
    description:
      "Designing digital experiences and engineering powerful business software solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${plusJakartaSans.variable} min-h-screen flex flex-col font-sans antialiased bg-(--bg-base) text-(--text-primary) relative selection:bg-purple-500/20 selection:text-purple-700 dark:selection:text-purple-300`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {/* Ambient ethereal purple atmospheric glows */}
          <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
            <div className="ambient-glow-sphere top-[-5%] left-[10%] w-[650px] h-[650px] bg-purple-300/35 dark:bg-purple-600/12" />
            <div className="ambient-glow-sphere top-[35%] right-[5%] w-[600px] h-[600px] bg-violet-200/30 dark:bg-violet-600/12" />
            <div className="ambient-glow-sphere top-[65%] left-[5%] w-[650px] h-[650px] bg-purple-200/30 dark:bg-purple-700/12" />
            <div className="ambient-glow-sphere bottom-[-5%] right-[10%] w-[550px] h-[550px] bg-fuchsia-200/25 dark:bg-fuchsia-700/12" />
          </div>

          <MotionProvider>
            <ScrollProgressBar />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <WhatsAppButton />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
