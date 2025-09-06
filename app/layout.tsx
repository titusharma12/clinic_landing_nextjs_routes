import { ThemeProvider } from "../components/ThemeProvider"
import "./globals.css"
import type { Metadata } from "next"


export const metadata: Metadata = {
  title: "Sparsh Clinic",
  description: "Clinic Website",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider defaultTheme="system" storageKey="sparsh-theme">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
