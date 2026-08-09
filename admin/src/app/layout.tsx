import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
import NotificationsListener from "@/components/NotificationsListener";
import { Toaster } from "sonner";
import styles from "./layout.module.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Eventora Admin",
  description: "Admin dashboard for Eventora",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable}`}>
        <div className={styles.layout}>
          <Sidebar />
          <main className={styles.main}>
            {children}
          </main>
        </div>
        <Toaster richColors closeButton />
        <NotificationsListener />
      </body>
    </html>
  );
}
