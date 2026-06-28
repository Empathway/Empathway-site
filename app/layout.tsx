import type { Metadata } from 'next'
import '@/styles/globals.css'
import FloatingNav from '@/components/navigation/FloatingNav'
import ScrollProgress from '@/components/navigation/ScrollProgress'
import LenisProvider from '@/components/ui/LenisProvider'
import LoadingScreen from '@/components/ui/LoadingScreen'

export const metadata: Metadata = {
  title: 'Empathway — A mental wellness space',
  description: 'A place for every part of you that has nowhere else to go.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col" style={{ background: '#ffffff', color: '#111111' }}>
        <LenisProvider>
          <LoadingScreen />
          <ScrollProgress />
          <FloatingNav />
          <main className="flex-1">{children}</main>
        </LenisProvider>
      </body>
    </html>
  )
}
