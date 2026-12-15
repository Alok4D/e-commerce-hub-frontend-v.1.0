import type { Metadata } from "next";
import "./globals.css";
import { CompareProvider } from "./compare/_components/CompareContext";
import StoreProvider from "@/components/providers/StoreProvider";
import FloatingSupportWidget from "./_components/FloatingSupportWidget";

export const metadata: Metadata = {
  title: "Electro",
  description: "Electronics & Gadgets eCommerce Store",
  icons: {
    icon: [
      { url: "/logo/electro.svg", type: "image/svg+xml" },
      { url: "/logo/electro-logo.png", type: "image/png" },
    ],
    shortcut: "/logo/electro-logo.png",
    apple: "/logo/electro-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning className="font-sans antialiased">
        <StoreProvider>
          <CompareProvider>
            <div className="min-h-screen flex flex-col">
              <main className="flex-1">{children}</main>
            </div>
            <FloatingSupportWidget />
          </CompareProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
