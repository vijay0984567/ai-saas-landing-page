import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ADmyBRAND AI Suite - Unleash AI-Driven Growth",
  description:
    "Transform your marketing with our comprehensive AI suite. Automate campaigns, personalize customer experiences, and scale your business with intelligent insights.",
  keywords: "AI marketing, automation, personalization, business growth, SaaS",
  openGraph: {
    title: "ADmyBRAND AI Suite - Unleash AI-Driven Growth",
    description: "Transform your marketing with our comprehensive AI suite.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
        />
      </body>
    </html>
  )
}
