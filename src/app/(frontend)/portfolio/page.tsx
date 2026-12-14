import type { Metadata } from 'next'
import { headers } from 'next/headers'
import Link from 'next/link'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { ClientCta } from '@/components/ClientCta'
import { Feed } from '@/components/Feed'
import { ProfileHeader } from '@/components/ProfileHeader'
import { WhatsAppFloat } from '@/components/WhatsAppFloat'
import { RECRUITER_ONLY_SLUGS } from '@/lib/audience'
import { instagramUrl } from '@/lib/instagram'
import { contactMessage, formatPhone, whatsappUrl } from '@/lib/whatsapp'

// Busca os dados a cada visita: um post publicado no /admin aparece na hora.
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Projetos',
  description:
    'Automações que já tiraram trabalho manual de lojas e escritórios: escala, conciliação de caixas, carga nos caixas, cadastro de produtos e relatórios. Veja o resultado de cada uma e peça o diagnóstico grátis.',
  alternates: { canonical: '/portfolio' },
}

/**
 * /portfolio: o catálogo para o cliente (dono de rede de lojas, contabilidade, distribuidora, clínica).
 * Mostra os projetos que resolvem problema de empresa, com o resultado à vista, e termina no diagnóstico grátis.
 * Trajetória, tecnologias e projetos de estudo ficam em /carreira (para recrutadores).
 */
export default async function PortfolioPage() {
  const payload = await getPayload({ config })

  // Promise.all dispara as consultas ao mesmo tempo em vez de uma depois da outra.
  const [profile, projects, { user }] = await Promise.all([
    payload.findGlobal({ slug: 'profile', depth: 1 }),
    payload.find({
      collection: 'projects',
      depth: 1, // traz a imagem de capa completa (url, alt), não só o id
      limit: 100,
      where: { slug: { not_in: RECRUITER_ONLY_SLUGS } },
      // Fixados primeiro; o resto segue a ordem que você arrasta no /admin.
      sort: ['-pinned', '_order'],
      // overrideAccess: false aplica as regras de acesso de um visitante:
      // rascunhos não aparecem no feed público.
      overrideAccess: false,
    }),
    // Só para saber se quem está vendo é você (logado no /admin): aí aparece o atalho do dashboard.
    payload.auth({ headers: await headers() }).catch(() => ({ user: null })),
  ])

  const whatsapp = whatsappUrl(profile.links?.whatsapp, contactMessage(profile.name))

  return (
    <>
      <ProfileHeader profile={profile} projectCount={projects.totalDocs} />
      <Feed projects={projects.docs} title="Projetos que já tiraram trabalho manual de empresas" />
      {user && (
        <p style={{ textAlign: 'right', margin: 0 }}>
          <Link href="/dashboard" className="foot-dash" aria-label="Dashboard" title="Dashboard">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <rect x="1" y="9" width="3" height="6" rx="1" /><rect x="6.5" y="4" width="3" height="11" rx="1" /><rect x="12" y="1" width="3" height="14" rx="1" />
            </svg>
          </Link>
        </p>
      )}
      {whatsapp && <WhatsAppFloat href={whatsapp} />}
      {/* A faixa final é a última coisa do <main>: encosta no rodapé (ver main > .band:last-child). */}
      <ClientCta
        whatsapp={whatsapp}
        phone={formatPhone(profile.links?.whatsapp)}
        instagram={instagramUrl(profile.links?.instagram)}
      />
    </>
  )
}
