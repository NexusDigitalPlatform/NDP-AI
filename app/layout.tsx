import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Konsultan Pajak AI · NDP",
  description:
    "Konsultan Pajak AI — menjawab dari basis regulasi resmi terkurasi, dengan rujukan pasal yang dapat ditelusuri. Nexus Digital Platform.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
