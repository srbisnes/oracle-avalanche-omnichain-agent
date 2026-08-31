import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "AgentGuard by elcryptoboy", description: "Security guardrails for autonomous AI agents." };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
