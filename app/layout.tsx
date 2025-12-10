import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";

// components
import Header from "@/components/server-components/header";
import Sidebar from "@/components/server-components/sidebar";

const roboto = Roboto({
  variable: "--font-roboto",
});

const robotoMono = Roboto({
  variable: "--font-roboto-mono",
});

export const metadata: Metadata = {
  title: "Starred Job Finder",
  description: "Assigned by Starred",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full overflow-hidden">
      <body
        className={`${roboto.variable} ${robotoMono.variable} h-full overflow-hidden`}
      >
        <div className="flex h-screen overflow-hidden">
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <Header />
            <main className="flex-1 overflow-y-auto px-6 pb-6">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
