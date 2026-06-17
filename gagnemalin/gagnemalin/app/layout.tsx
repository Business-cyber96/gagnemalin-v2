import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GagneMalin - Gagnez de l\'argent facilement | Plateforme #1 FR',
  description: 'Découvrez les meilleures opportunités curatisées pour gagner ou économiser de l\'argent. +1250€ gagnés par nos utilisateurs.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="bg-white text-gray-900">
        {children}
      </body>
    </html>
  )
}
