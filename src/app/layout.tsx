import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MiracleFlow | Smooth Business Workflows & Automation",
  description: "Stop missing leads. We design and build seamless custom automations for local businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased font-sans">
      <body className="min-h-full flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
