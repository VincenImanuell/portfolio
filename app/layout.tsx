import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vincen Imanuel — Full-Stack Web3 Developer",
  description: "Vincen Imanuel — full-stack developer building Web3 products across smart contracts, APIs and user interfaces.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
