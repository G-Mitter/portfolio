import Link from 'next/link'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { LogoMark } from '@/components/LogoMark'
import { diagnosticMessage, whatsappUrl } from '@/lib/whatsapp'

/** Links do cabeçalho. Os #...-titulo são os ids dos títulos de cada seção da home. */
const LINKS = [
  { label: 'Projetos', href: '/projetos' },
  { label: 'Serviços', href: '/#servicos-titulo' },
  { label: 'Como funciona', href: '/#processo-titulo' },
  { label: 'Perguntas', href: '/#faq-titulo' },
  { label: 'Contato', href: '/#contato' },
]

/**
 * Cabeçalho fixo no topo: logo, navegação e o botão do WhatsApp sempre à vista.
 * Lê o Perfil só para o número do WhatsApp; se o banco falhar, o botão vira "Contato".
 * No celular, o menu é um <details> nativo (abre e fecha sem JavaScript, funciona no teclado).
 */
export async function SiteHeader() {
  const profile = await getPayload({ config })
    .then((payload) => payload.findGlobal({ slug: 'profile', depth: 0 }))
    .catch(() => null)
  const whatsapp = whatsappUrl(profile?.links?.whatsapp, diagnosticMessage(profile?.name ?? 'Guilherme'))

  return (
    <header className="site-header" data-onde="menu">
      <div className="sh-bar">
        <span className="sh-logo">
          <LogoMark href="/" />
        </span>
        <nav className="sh-nav" aria-label="Principal">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </nav>
        <a
          className="sh-cta"
          href={whatsapp ?? '/#contato'}
          {...(whatsapp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {whatsapp ? (
            <>
              <span className="long">Pedir diagnóstico grátis</span>
              <span className="short">Diagnóstico grátis</span>
            </>
          ) : (
            'Contato'
          )}
        </a>
        <details className="sh-menu">
          <summary>Menu</summary>
          <nav aria-label="Principal (celular)">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href}>{l.label}</Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  )
}
