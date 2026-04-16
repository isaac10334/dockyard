import { SiteHeader } from "@/components/site/site-header"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Dockyard",
  description: "Registry-driven Dock ecosystem scaffold",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="mx-auto min-h-screen max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <SiteHeader />
          <main>{children}</main>
        </div>
      </body>
    </html>
  )
}
