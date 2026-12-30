import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Kosova Legal AI", description: "AI-powered legal information workspace for Kosovo" };
export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="sq"><body>{children}</body></html>;
}

