import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "@/shared/styles/globals.css";
import { cn } from "@/shared/lib/utils";
import Providers from "@/shared/provider/Providers";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Geazy",
  description:
    "Pantau pertumbuhan, catat nutrisi, dan temukan menu MPASI bersama Geazy.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={cn("h-full font-sans antialiased", plusJakartaSans.variable)}
    >
      <body className="flex min-h-full flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
