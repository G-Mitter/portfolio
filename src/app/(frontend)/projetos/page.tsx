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

// Casos que falam com o cliente, agrupados por serviço. Cada texto é um pedaço do título do projeto no /admin
// (Not Chicken e WinCorretor ficam só em /portfolio, para recrutadores). `id` é o destino do link "Ver exemplos" da home.
const GROUPS = [
  {
    id: 'automacoes',
    title: 'Automações',
    matches: ['fotos e cadastro', 'escala 5x2', 'carga dos caixas', 'arquivos da contabilidade', 'conciliador', 'supplyflow', 'metas por loja', 'pdf', 'bi de fechamento', 'agendamento pelo whatsapp'],
  },
  { id: 'sites', title: 'Criação de sites', matches: ['portfólio'] },
  { id: 'suporte', title: 'Suporte técnico', matches: ['portal de ti', 'e-mail próprio'] },
]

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

  const groups = GROUPS.map((group) => ({
    ...group,
    cases: projects.docs.filter((p) => group.matches.some((match) => p.title.toLowerCase().includes(match))),
  })).filter((group) => group.cases.length > 0)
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
      {groups.map((group) => (
        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-titulo`}>
          <h2 id={`${group.id}-titulo`} className="group-title">{group.title}</h2>
          <div className="grid cat-grid">
            {group.cases.map((project) => (
              <ProjectCard key={project.id} project={project} catalog />
            ))}
          </div>
        </section>
      ))}
      <ContactSection whatsapp={whatsapp} phone={formatPhone(profile.links?.whatsapp)} email={profile.links?.email} />
      {diagnostic && <WhatsAppFloat href={diagnostic} />}
    </>
  )
}
