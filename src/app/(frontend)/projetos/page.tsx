import type { Metadata } from 'next'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { ContactSection } from '@/components/ContactSection'
import { ProjectCard } from '@/components/ProjectCard'
import { WhatsAppFloat } from '@/components/WhatsAppFloat'
import { Button } from '@/components/ui/button'
import { contactMessage, diagnosticMessage, formatPhone, whatsappUrl } from '@/lib/whatsapp'

// Busca os dados a cada visita: o que muda no /admin aparece na hora.
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Projetos de automação para empresas',
  description:
    'Casos reais de automação para redes de lojas e empresas: escala de folgas, carga de caixas, conciliação, relatórios e mais. Peça um diagnóstico grátis.',
  alternates: { canonical: '/projetos' },
}

// Casos que falam com o cliente. Cada texto é um pedaço do título do projeto no /admin
// (o que é só estudo, curso ou site pessoal fica de fora e aparece em /portfolio, para recrutadores).
const CLIENT_CASES = ['fotos e cadastro', 'escala 5x2', 'carga dos caixas', 'conciliador', 'supplyflow', 'metas por loja', 'pdf', 'bi de fechamento']

/** /projetos: catálogo para clientes. Resultado à vista em cada caso e o diagnóstico grátis no topo e no fim. */
export default async function ProjetosPage() {
  const payload = await getPayload({ config })
  const [profile, projects] = await Promise.all([
    payload.findGlobal({ slug: 'profile', depth: 1 }),
    payload.find({
      collection: 'projects',
      depth: 1,
      limit: 100,
      sort: ['-pinned', '_order'],
      overrideAccess: false, // rascunhos não aparecem
    }),
  ])

  const cases = projects.docs.filter((p) => CLIENT_CASES.some((match) => p.title.toLowerCase().includes(match)))
  const diagnostic = whatsappUrl(profile.links?.whatsapp, diagnosticMessage(profile.name))
  const whatsapp = whatsappUrl(profile.links?.whatsapp, contactMessage(profile.name))

  return (
    <>
      <section className="catalog-head">
        <h1>Trabalho manual que virou robô</h1>
        <p>Casos reais de redes de lojas e empresas. Veja o resultado de cada um e peça o diagnóstico grátis do seu processo.</p>
        <Button asChild size="lg" variant={diagnostic ? 'whatsapp' : 'default'}>
          <a href={diagnostic ?? '#contato'} {...(diagnostic && { target: '_blank', rel: 'noopener noreferrer' })}>
            Pedir diagnóstico grátis no WhatsApp
          </a>
        </Button>
      </section>
      <div className="grid cat-grid">
        {cases.map((project) => (
          <ProjectCard key={project.id} project={project} catalog />
        ))}
      </div>
      <ContactSection whatsapp={whatsapp} phone={formatPhone(profile.links?.whatsapp)} email={profile.links?.email} />
      {diagnostic && <WhatsAppFloat href={diagnostic} />}
    </>
  )
}
