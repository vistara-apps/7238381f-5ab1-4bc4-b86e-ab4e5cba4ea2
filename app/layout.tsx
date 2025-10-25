import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./components/Providers";
import { ThemeProvider } from "./components/ThemeProvider";

export const metadata: Metadata = {
  title: "Onchain Social Pay",
  description: "Frictionless, social payments and interaction rewards on Base for Farcaster",
  openGraph: {
    title: "Onchain Social Pay",
    description: "Frictionless, social payments and interaction rewards on Base for Farcaster",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <Providers>{children}</Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
