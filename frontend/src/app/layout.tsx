import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/auth-context";
import { UIProvider } from "@/context/ui-context";
import { Sidebar } from "@/components/sidebar";
import { Navbar } from "@/components/navbar";
import { ToastOverlay } from "@/components/toast-overlay";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "LPU Research & Project Hub",
  description: "Centralized AI-powered discovery platform for LPU students and faculty.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${outfit.variable} antialiased min-h-screen flex flex-col`}>
        <UIProvider>
          <AuthProvider>
            <div className="flex-1 flex flex-col">
              <Navbar />
              <div className="flex-1 flex overflow-hidden">
                <Sidebar />
                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-background">
                  <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
                    {children}
                  </div>
                </main>
              </div>
            </div>
            <ToastOverlay />
          </AuthProvider>
        </UIProvider>
      </body>
    </html>
  );
}
