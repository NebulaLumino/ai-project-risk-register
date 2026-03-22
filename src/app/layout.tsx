import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "AI Project Risk Register", description: "AI-powered AI Project Risk Register" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
