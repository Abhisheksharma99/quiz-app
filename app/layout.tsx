import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'FitPath - Personalized Fitness Quiz',
  description: 'Discover your perfect fitness journey with our personalized quiz. Get tailored workout recommendations and tips based on your goals, experience, and preferences.',
  keywords: ['fitness', 'quiz', 'workout', 'personalized', 'health', 'exercise', 'recommendations'],
  authors: [{ name: 'FitPath' }],
  openGraph: {
    title: 'FitPath - Personalized Fitness Quiz',
    description: 'Discover your perfect fitness journey with our personalized quiz',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        {children}
      </body>
    </html>
  )
}
