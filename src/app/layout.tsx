import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Citywide Travels — Mini Dispatch & Ride Manager",
  description:
    "Clean light-mode dispatch dashboard for managing customer rides, vehicles, fares, and trip statuses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
