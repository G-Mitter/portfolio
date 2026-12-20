import { JetBrains_Mono, Manrope } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import React from 'react'

import { Footer } from '@/components/Footer'
import { SiteHeader } from '@/components/SiteHeader'
import { WhatsAppTracker } from '@/components/WhatsAppTracker'
import { ViewCounter } from '@/components/ViewCounter'
import { siteUrl } from '@/lib/siteUrl'

import './tailwind.css'
import './styles.css'

/**
 * next/font baixa as fontes do Google no momento do build e serve
 * junto com o site. Assim o visitante não depende do servidor do Google
 * e a página não "pisca" trocando de fonte.
 * Cada fonte vira uma variável CSS (--font-display etc.) usada no styles.css.
 */
// Manrope serve para títulos e texto: no styles.css, --display e --body usam a mesma variável (--font-body).
const body = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
})
// Mono: a marca [guimitter] e as etiquetas.
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

// O Next usa o endereço completo para links relativos nos metadados, como a
// imagem de prévia (og:image) que o LinkedIn e o WhatsApp mostram ao compartilhar.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Guilherme Mitter (guimitter) · Automações em Belo Horizonte e Santa Luzia',
    template: '%s · Guilherme Mitter',
  },
  description:
    'Guilherme Mitter (guimitter), desenvolvedor de automações, sites e IA em Santa Luzia e Belo Horizonte. Veja os projetos e peça um orçamento.',
  // Prévia ao compartilhar o link (LinkedIn, WhatsApp). O Next completa url e imagem de cada página.
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Guilherme Mitter',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Guilherme Mitter, automações em Santa Luzia e Belo Horizonte' }],
  },
  twitter: { card: 'summary_large_image' },
}

// Cor da barra do navegador no celular, igual ao fundo claro do site.
export const viewport: Viewport = { themeColor: '#f4f6fb' }

// O rodapé lê o Perfil no banco: sem isso o Next tentaria montar páginas estáticas (ex.: 404) já no build.
export const dynamic = 'force-dynamic'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${body.variable} ${mono.variable}`}>
      <body>
        {/* Barra fina que enche conforme a página rola (só CSS; ver .read-bar no styles.css). */}
        <div className="read-bar" aria-hidden="true" />
        {/* Quem navega pelo teclado pula direto para o conteúdo (o link só aparece ao receber foco). */}
        <a className="skip" href="#conteudo">
          Pular para o conteúdo
        </a>
        <SiteHeader />
        <main className="wrap" id="conteudo">{children}</main>
        {/* Rodapé claro, como o resto do site. */}
        <Footer />
        {/* Conta as visualizações de cada página para mostrar em /admin > Visualizações. */}
        <ViewCounter />
        <WhatsAppTracker />
      </body>
    </html>
  )
}
