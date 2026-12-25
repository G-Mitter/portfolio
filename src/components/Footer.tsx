import Link from 'next/link'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { LogoMark } from '@/components/LogoMark'
import { PRODUCTS } from '@/lib/products'
import { instagramUrl } from '@/lib/instagram'
import { contactMessage, formatPhone, whatsappUrl } from '@/lib/whatsapp'

/**
 * Rodapé do site em quatro áreas: marca, navegação, produtos e contato.
 * O contato é para o cliente (WhatsApp com o número escrito, Instagram, e-mail);
 * LinkedIn, GitHub e currículo ficam na página /portfolio, ligada por "Para recrutadores".
 * Os dados de contato vêm do Perfil (/admin); o que estiver vazio não aparece.
 * Se o banco falhar, o rodapé ainda mostra marca e navegação em vez de derrubar a página.
 */
export async function Footer() {
  const profile = await getPayload({ config })
    .then((payload) => payload.findGlobal({ slug: 'profile', depth: 0 }))
    .catch(() => null)

  const email = profile?.links?.email
  const whatsapp = whatsappUrl(profile?.links?.whatsapp, contactMessage(profile?.name ?? 'Guilherme'))
  const phone = formatPhone(profile?.links?.whatsapp)
  const instagram = instagramUrl(profile?.links?.instagram)
  const handle = instagram?.match(/instagram\.com\/([^/?#]+)/)?.[1]

  return (
    <footer className="foot" data-onde="rodape">
      <div className="foot-grid">
        <div className="foot-brand">
          <LogoMark label="guimitter, Guilherme Mitter - Automações" />
          <p>
            <b>Guilherme Mitter</b>
            <br />
            Automações para empresas
          </p>
        </div>
        <nav aria-label="Rodapé">
          <h2>Navegação</h2>
          <ul>
            <li><Link href="/">Início</Link></li>
            <li><Link href="/projetos">Projetos</Link></li>
            <li><Link href="/#contato">Contato</Link></li>
            <li><Link href="/portfolio">Para recrutadores</Link></li>
          </ul>
        </nav>
        <nav aria-label="Produtos">
          <h2>Produtos</h2>
          <ul>
            {PRODUCTS.map((p) => (
              <li key={p.slug}><Link href={`/${p.slug}`}>{p.name}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>Contato</h2>
          <ul>
            <li>{profile?.location ?? 'Belo Horizonte, MG'}</li>
            {whatsapp && (
              <li>
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp{phone ? ` ${phone}` : ''}
                </a>
              </li>
            )}
            {instagram && (
              <li>
                <a href={instagram} target="_blank" rel="noopener noreferrer">
                  Instagram{handle ? ` @${handle}` : ''}
                </a>
              </li>
            )}
            {email && (
              <li>
                <a href={`mailto:${email}`}>{email}</a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <p className="foot-copy">© 2026 Guilherme Mitter - Automações. Todos os direitos reservados.</p>
    </footer>
  )
}
