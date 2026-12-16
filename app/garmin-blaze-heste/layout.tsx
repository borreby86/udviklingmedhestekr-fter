import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL('https://christinaborreby.dk'),
  title: 'Garmin Blaze til heste | 20% rabat | Christina Borreby',
  description: 'Garmin Blaze, pulssensor og helsesystem til heste. Sådan bruger Christina Borreby den i den daglige træning af galophesten The Maestro, og hvordan du får 20% rabat.',
  robots: {
    index: false,
    follow: false
  },
  alternates: {
    canonical: 'https://christinaborreby.dk/garmin-blaze-heste'
  }
}

export default function GarminBlazeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
