import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Toaster } from "sonner"
import { ThemeProvider } from "@/components/layout/ThemeProvider"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: {
    default: "ContractIQ — AI Contract Intelligence",
    template: "%s | ContractIQ",
  },
  description:
    "AI-powered contract and tender intelligence platform. Upload procurement documents and get instant analysis of risks, deadlines, requirements, and action checklists.",
  keywords: ["contract analysis", "tender intelligence", "procurement AI", "govtech", "RFP analysis"],
  authors: [{ name: "ContractIQ" }],
  openGraph: {
    title: "ContractIQ — AI Contract Intelligence",
    description: "Upload contracts and tenders. Get instant AI analysis.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#171717" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
          <Toaster
            position="bottom-right"
            richColors
            closeButton
            toastOptions={{
              style: { fontFamily: "var(--font-geist-sans)" },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}
