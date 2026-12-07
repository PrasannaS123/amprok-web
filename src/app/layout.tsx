import type { Metadata } from "next";
import "@fontsource-variable/lexend";
import "./globals.css";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title:
    "AMPROK Industries Private Limited | Industrial Electric Motors & Gearboxes",
  description:
    "POWERING INDUSTRIES. DRIVING PERFORMANCE. Three-phase & single-phase AC induction motors, cast iron brake motors, IE2/IE3 motors, NMRV worm gearboxes, inline helical gearboxes and integrated gear motors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased bg-white text-[#0B2347] selection:bg-[#FF6B00] selection:text-white">
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
