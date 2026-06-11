import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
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
  title: "Cockpit Konsultasi Dokter — Klinik Arjawinangun Sehat",
  description:
    "Clinical Decision Support System (CDSS) berbasis AI untuk mendukung konsultasi dokter di Klinik Arjawinangun Sehat. Terintegrasi SatuSehat.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <TooltipProvider>
          {children}
        </TooltipProvider>
        <Toaster
          position="bottom-right"
          toastOptions={{
            classNames: {
              toast: "bg-white border-teal-200 shadow-lg",
              title: "text-foreground text-sm",
              description: "text-muted-foreground text-xs",
            },
          }}
        />
      </body>
    </html>
  );
}
