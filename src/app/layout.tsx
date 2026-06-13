import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SAVEUR — Digital Dining Experience | Where Every Dish Has a Story",
  description: "An immersive, world-class restaurant digital dining experience. Combining vintage newspaper menu gazettes, 3D ingredient deconstruction, live kitchen cams, documentary recipe timeline, and interactive floor plan game reservation.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-body selection:bg-gold selection:text-espresso">
        {children}
      </body>
    </html>
  );
}
