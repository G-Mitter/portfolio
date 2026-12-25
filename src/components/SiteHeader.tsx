import Link from 'next/link'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { HeaderCta } from '@/components/HeaderCta'
import { LogoMark } from '@/components/LogoMark'
import { PRODUCTS } from '@/lib/products'
import { diagnosticMessage, productMessage, whatsappUrl } from '@/lib/whatsapp'

/** Links do cabeçalho. Os #...-titulo são os ids dos títulos de cada seção da home. */
const LINKS = [
  { label: 'Produtos', href: '/#produtos-titulo' },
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
  const name = profile?.name ?? 'Guilherme'
  const phone = profile?.links?.whatsapp
  const whatsapp = whatsappUrl(phone, diagnosticMessage(name))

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
        <HeaderCta
          whatsapp={whatsapp}
          products={PRODUCTS.map((p) => ({ path: `/${p.slug}`, name: p.name, href: whatsappUrl(phone, productMessage(name, p.name)) }))}
        />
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
