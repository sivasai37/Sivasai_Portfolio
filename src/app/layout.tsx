import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Mokara Sivasai | Full Stack Developer | DSA Enthusiast | Problem Solver",
  description: "Personal portfolio of Mokara Sivasai, Full Stack Developer, DSA Enthusiast, and Problem Solver with 700+ DSA problems solved.",
  authors: [{ name: "Mokara Sivasai" }],
  keywords: ["Mokara Sivasai", "Full Stack Developer", "DSA Enthusiast", "Problem Solver", "Software Engineer Portfolio"],
  openGraph: {
    title: "Mokara Sivasai | Full Stack Developer Portfolio",
    description: "Premium SaaS-inspired personal portfolio showing case studies, coding stats, and milestone achievements.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased dark"
    >
      <body className="min-h-full flex flex-col bg-background text-foreground relative">
        <div className="noise-overlay" />
        <SmoothScroll>
          <main className="flex-1 flex flex-col">{children}</main>
        </SmoothScroll>
      </body>
    </html>
  );
}

