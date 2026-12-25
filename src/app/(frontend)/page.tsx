import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { About } from '@/components/About'
import { ContactSection } from '@/components/ContactSection'
import { Faq } from '@/components/Faq'
import { InstagramStrip } from '@/components/InstagramStrip'
import { Intro } from '@/components/Intro'
import { Process } from '@/components/Process'
import { ProductLinks } from '@/components/ProductLinks'
import { RobotVideo } from '@/components/RobotVideo'
import { ProductVideo } from '@/components/ProductVideo'
import { Statement } from '@/components/Statement'
import { Services } from '@/components/Services'
import { Testimonials } from '@/components/Testimonials'
import { Button } from '@/components/ui/button'
import { instagramUrl } from '@/lib/instagram'
import { siteUrl } from '@/lib/siteUrl'
import { diagnosticMessage, formatPhone, projectMessage, whatsappUrl } from '@/lib/whatsapp'

// Busca os dados a cada visita: o que você muda no /admin aparece na hora.
export const dynamic = 'force-dynamic'

// Endereço oficial da página: evita o Google tratar /?projeto=... como outra página.
export const metadata: Metadata = { alternates: { canonical: '/' } }

// Vídeos da seção "Veja os robôs trabalhando" (public/videos/robo-<name>.mp4 e -poster.jpg).
// `match` é um pedaço do título do projeto no /admin: com ele o cartão ganha o link "Ver o projeto".
const DEMOS = [
  {
    name: 'carga',
    title: 'Carga dos Caixas',
    match: 'carga dos caixas',
    text: 'O robô envia produtos e preços para os caixas das 23 lojas, sem ninguém na frente.',
    label: 'O robô marca o que mudou, puxa os produtos, envia para os caixas, confere se chegou e repete nas 23 lojas. Dados fictícios.',
  },
  {
    name: 'bi',
    title: 'BI de Fechamento e Metas',
    match: 'bi de fechamento',
    text: 'Aponta onde o caixa não bateu e manda a meta do dia no WhatsApp. Eu defini as regras do BI.',
    label: 'O BI confere o caixa das lojas, acha a diferença até o pagamento do operador e envia a meta do dia aos gerentes. Dados fictícios.',
  },
  {
    name: 'fotos',
    title: 'Fotos e cadastro de produtos',
    match: 'fotos e cadastro',
    text: 'Recorta as fotos, lê a ficha escrita à mão e monta o cadastro da loja virtual.',
    label: 'As fotos são recortadas, a ficha à mão vira planilha e os produtos entram ocultos na loja virtual para revisão. De 2 horas para 5 minutos por lote. Dados fictícios.',
  },
]

type Props = {
  // ?projeto=slug vem do botão "Quer algo parecido?" da página de um projeto.
  searchParams: Promise<{ projeto?: string | string[] }>
}

/**
 * Página inicial (guimitter.com.br): apresentação para clientes.
 * Mostra quem você é, os robôs trabalhando (um vídeo por projeto, com link) e o que você oferece,
 * e termina no formulário de contato. O feed completo fica em /portfolio.
 */
export default async function HomePage({ searchParams }: Props) {
  const { projeto: projetoParam } = await searchParams
  const payload = await getPayload({ config })

  const [profile, projects, igPosts] = await Promise.all([
    payload.findGlobal({ slug: 'profile', depth: 1 }),
    payload.find({
      collection: 'projects',
      depth: 0, // só título e endereço: servem para ligar cada demonstração ao seu projeto
      limit: 50,
      sort: ['-pinned', '_order'],
      overrideAccess: false,
    }),
    // Capas dos últimos posts do feed (stories ficam de fora); só os que já têm capa no Blob.
    payload.find({
      collection: 'instagram-posts',
      where: { and: [{ tipo: { not_equals: 'story' } }, { capaUrl: { exists: true } }] },
      sort: '-publicadoEm',
      limit: 6,
      depth: 0,
      select: { link: true, capaUrl: true },
    }),
  ])

  // Quem veio de "Quer algo parecido?" abre o WhatsApp já falando do projeto que viu (o endereço vira texto: "robo-carga" -> "robo carga").
  const projeto = typeof projetoParam === 'string' ? projetoParam.replace(/[^a-z0-9-]/gi, '').replace(/-/g, ' ').slice(0, 60) : ''
  const whatsapp = whatsappUrl(
    profile.links?.whatsapp,
    projeto ? projectMessage(profile.name, projeto) : diagnosticMessage(profile.name),
  )
  // Cada demonstração ganha o link do projeto cujo título tem o `match`; sem projeto, fica sem link.
  const demos = DEMOS.map((demo) => {
    const project = projects.docs.find((p) => p.title.toLowerCase().includes(demo.match))
    return { ...demo, href: project ? `/projetos/${project.slug}` : undefined }
  })
  const avatar = typeof profile.avatar === 'object' ? profile.avatar : null

  // Dados estruturados (schema.org): a "ficha" que o Google lê para saber quem você é e onde atende.
  const person = {
    '@type': 'Person',
    '@id': `${siteUrl}/#pessoa`,
    name: profile.name,
    alternateName: ['guimitter', profile.handle].filter(Boolean),
    jobTitle: profile.role,
    url: siteUrl,
    image: avatar?.url ? new URL(avatar.url, siteUrl).toString() : undefined,
    address: { '@type': 'PostalAddress', addressLocality: 'Belo Horizonte', addressRegion: 'MG', addressCountry: 'BR' },
    areaServed: ['Santa Luzia', 'Belo Horizonte'].map((name) => ({ '@type': 'City', name })),
    knowsAbout: ['Automação de processos', 'RPA', 'Python', 'Desenvolvimento web', 'Inteligência artificial'],
    sameAs: [profile.links?.github, profile.links?.linkedin, instagramUrl(profile.links?.instagram)].filter(Boolean),
  }
  // O site em si e o serviço oferecido, ligados à pessoa pelo @id.
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      person,
      { '@type': 'WebSite', '@id': `${siteUrl}/#site`, url: siteUrl, name: 'Guilherme Mitter', inLanguage: 'pt-BR', publisher: { '@id': person['@id'] } },
      {
        '@type': 'ProfessionalService',
        '@id': `${siteUrl}/#servico`,
        name: 'Guilherme Mitter Automações',
        url: siteUrl,
        image: `${siteUrl}/og.png`,
        description: 'Automação de processos, RPA, Python e sites para empresas em Santa Luzia e Belo Horizonte.',
        founder: { '@id': person['@id'] },
        areaServed: person.areaServed,
      },
    ],
  }

  return (
    <>
      {/* O "<" é trocado para que nenhum texto do /admin consiga fechar a tag <script>. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <Intro profile={profile} projectCount={projects.totalDocs} />
      <section className="film band band-white" aria-labelledby="video-titulo">
        <h2 id="video-titulo">Veja em 45 segundos</h2>
        <ProductVideo
          src="/videos/home.mp4"
          poster="/videos/home-poster.jpg"
          label="Vídeo de apresentação: os robôs tiram o trabalho repetitivo da sua equipe, como responder clientes, montar a escala 5x2, conferir vendas e baixar os arquivos da contabilidade. Diagnóstico grátis. Dados fictícios."
        />
      </section>
      <Statement />
      <section className="products band band-white" aria-labelledby="produtos-titulo">
        <h2 id="produtos-titulo">Conheça os produtos</h2>
        <ProductLinks />
      </section>
      <section className="demo band band-light" aria-labelledby="demo-titulo">
        <h2 id="demo-titulo">Veja os robôs trabalhando</h2>
        <div className="robots">
          {demos.map((demo) => (
            <figure key={demo.name}>
              <RobotVideo name={demo.name} label={demo.label} />
              <figcaption>
                <b>{demo.title}</b>
                <span>{demo.text}</span>
                {demo.href && <Link href={demo.href}>Ver o projeto →</Link>}
              </figcaption>
            </figure>
          ))}
        </div>
        <small>Demonstrações com dados fictícios.</small>
        <Button asChild>
          <Link href="/projetos">Ver todos os projetos →</Link>
        </Button>
      </section>
      <Services phone={profile.links?.whatsapp} name={profile.name} />
      <Process />
      <Testimonials testimonials={profile.testimonials} />
      <Faq />
      <About />
      <ContactSection
        whatsapp={whatsapp}
        phone={formatPhone(profile.links?.whatsapp)}
        email={profile.links?.email}
      />
      <InstagramStrip items={igPosts.docs} profileUrl={instagramUrl(profile.links?.instagram)} />
    </>
  )
}
