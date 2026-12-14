import type { Metadata } from 'next'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { CareerHeader } from '@/components/CareerHeader'
import { Feed } from '@/components/Feed'
import { Skills } from '@/components/Skills'
import { Timeline } from '@/components/Timeline'

// Busca os dados a cada visita: o que você muda no /admin aparece na hora.
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Carreira',
  description:
    'Trajetória, tecnologias e todos os projetos de Guilherme Mitter, desenvolvedor de automação e sistemas em Belo Horizonte. Currículo em PDF, LinkedIn e GitHub.',
  alternates: { canonical: '/carreira' },
}

/**
 * /carreira: a página para recrutadores. Tudo o que saiu do catálogo do cliente (/portfolio):
 * currículo, LinkedIn e GitHub, todos os projetos (inclusive os de estudo) com as tecnologias,
 * a linha do tempo e a lista de tecnologias. Ligada pelo rodapé ("Para recrutadores").
 */
export default async function CareerPage() {
  const payload = await getPayload({ config })

  const [profile, projects] = await Promise.all([
    payload.findGlobal({ slug: 'profile', depth: 1 }),
    payload.find({
      collection: 'projects',
      depth: 1,
      limit: 100,
      sort: ['-pinned', '_order'],
      overrideAccess: false,
    }),
  ])

  return (
    <>
      <CareerHeader profile={profile} projectCount={projects.totalDocs} />
      <Feed projects={projects.docs} audience="recruiter" title="Todos os projetos" />
      <Timeline />
      <Skills skills={profile.skills} />
    </>
  )
}
