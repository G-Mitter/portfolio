import Image from 'next/image'
import Link from 'next/link'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { instagramUrl } from '@/lib/instagram'
import { contactMessage, formatPhone, whatsappUrl } from '@/lib/whatsapp'

/**
 * Rodapé do site em três áreas: marca, navegação e contato.
 * O contato é para o cliente (WhatsApp com o número escrito, Instagram, e-mail);
 * LinkedIn, GitHub e currículo ficam no /portfolio (para recrutadores), ligado por "Para recrutadores".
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
    <footer className="foot band-dark">
      <div className="foot-grid">
        <div className="foot-brand">
          <Image src="/marca/logo-escuro.png" alt="Guilherme Mitter - Automações" width={200} height={40} />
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
