import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'

import config from '@/payload.config'
import type { Media } from '@/payload-types'
import { DemoVideo } from '@/components/DemoVideo'
import { Gallery } from '@/components/Gallery'
import { TechBadge } from '@/components/TechBadge'
import { PostCover } from '@/components/PostCover'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { isRecruiterOnly, RECRUITER_ONLY_SLUGS } from '@/lib/audience'
import { STATUS_LABELS } from '@/lib/labels'
import { siteUrl } from '@/lib/siteUrl'
import { projectMessage, whatsappUrl } from '@/lib/whatsapp'

export const dynamic = 'force-dynamic'

type Props = {
  // [slug] no nome da pasta vira este parâmetro. Ex.: /projetos/wincorretor -> slug = 'wincorretor'
  params: Promise<{ slug: string }>
}

/**
 * Busca um projeto pelo slug.
 * `cache` do React garante que generateMetadata e a página, que pedem o
 * mesmo projeto, façam uma consulta só ao banco.
 */
const getProject = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'projects',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
    overrideAccess: false,
  })
  return result.docs[0] ?? null
})

// Título e prévia do link quando alguém compartilha no LinkedIn/WhatsApp (Open Graph).
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return {}

  const cover = typeof project.cover === 'object' ? project.cover : null
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projetos/${slug}` },
    // O openGraph da página substitui o do layout, por isso repete o básico e cai na imagem padrão sem capa.
    openGraph: {
      type: 'article',
      locale: 'pt_BR',
      siteName: 'Guilherme Mitter',
      title: project.title,
      description: project.summary,
      images: [cover?.url ?? '/og.png'],
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = await getProject(slug)

  // Slug que não existe (ou rascunho) -> página 404.
  if (!project) notFound()

  // Junta a capa e a galeria numa lista só de imagens para o carrossel.
  // O filtro descarta itens que vieram só como id (número) ou sem url.
  const images = [project.cover, ...(project.gallery ?? [])].filter(
    (item): item is Media => typeof item === 'object' && item !== null && Boolean(item.url),
  )

  // Vídeo de demonstração (opcional, enviado no /admin). Sem o vertical, o 16:9 serve para o celular também.
  const demoWide = typeof project.demoVideo === 'object' ? project.demoVideo?.url : null
  const demoTall = typeof project.demoVideoTall === 'object' ? project.demoVideoTall?.url : null

  // Links internos: outros projetos no fim da página mantêm o visitante (e o Google) navegando pelo site.
  // Numa página de cliente, os outros também são de cliente (os de estudo ficam no /portfolio, para recrutadores).
  const recruiterOnly = isRecruiterOnly(slug)
  const payload = await getPayload({ config })
  const [others, profile] = await Promise.all([
    payload.find({
      collection: 'projects',
      where: recruiterOnly
        ? { slug: { not_equals: slug } }
        : { slug: { not_in: [slug, ...RECRUITER_ONLY_SLUGS] } },
      sort: ['-pinned', '_order'],
      limit: 3,
      depth: 0,
      overrideAccess: false,
      select: { title: true, slug: true, result: true },
    }),
    payload.findGlobal({ slug: 'profile', depth: 0 }),
  ])
  // O botão do WhatsApp já diz qual projeto a pessoa viu; sem número no /admin, vai para o formulário.
  const whatsapp = whatsappUrl(profile.links?.whatsapp, projectMessage(profile.name, project.title))

  // Dados estruturados do projeto (schema.org), lidos pelo Google.
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.summary,
    url: `${siteUrl}/projetos/${slug}`,
    image: images[0]?.url ? new URL(images[0].url, siteUrl).toString() : undefined,
    keywords: project.stack.join(', '),
    author: { '@type': 'Person', name: 'Guilherme Mitter', url: siteUrl },
  }

  return (
    <>
      {/* O "<" é trocado para que nenhum texto do /admin consiga fechar a tag <script>. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      {/* Volta para a lista de que o projeto faz parte: o catálogo do cliente ou o portfólio do recrutador. */}
      <Link className="back" href={recruiterOnly ? '/portfolio' : '/projetos'}>
        {recruiterOnly ? '← voltar ao portfólio' : '← voltar aos projetos'}
      </Link>
      <article className="detail">
        <div className="carousel">
          {images.length > 0 ? <Gallery images={images} /> : <PostCover project={project} large />}
        </div>
        <div className="side">
          <div className="body">
            <h1>{project.title}</h1>
            <Badge variant="status">
              <i className={`dot-${project.progress}`} />
              {STATUS_LABELS[project.progress]}
            </Badge>
            <p>{project.summary}</p>
            {project.result && (
              <div>
                <div className="label">Resultado</div>
                <div className="result">{project.result}</div>
              </div>
            )}
            {/* Chamada logo depois do resultado (o momento de maior interesse), ainda na primeira tela. */}
            {!recruiterOnly && (
              <div className="similar">
                <b>Quer algo parecido na sua empresa?</b>
                {whatsapp ? (
                  <Button asChild variant="whatsapp">
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                      Pedir diagnóstico grátis no WhatsApp
                    </a>
                  </Button>
                ) : (
                  <Button asChild variant="default">
                    <Link href={`/?projeto=${project.slug}#contato`}>Vamos conversar</Link>
                  </Button>
                )}
              </div>
            )}
            {project.description && (
              <div>
                <div className="label">Sobre o projeto</div>
                <div className="richtext">
                  <RichText data={project.description} />
                </div>
              </div>
            )}
            {/* Tecnologias recolhidas: interessam ao recrutador, para o cliente são jargão. */}
            {project.stack.length > 0 && (
              <details className="tech-details">
                <summary>Tecnologias usadas</summary>
                <div className="chips">
                  {project.stack.map((tech) => (
                    <TechBadge key={tech} name={tech} />
                  ))}
                </div>
              </details>
            )}
          </div>
          <div className="links">
            {project.links?.repository ? (
              <Button asChild>
                <a href={project.links.repository} target="_blank" rel="noopener noreferrer">
                  Ver código no GitHub
                </a>
              </Button>
            ) : (
              <Badge>Em uso numa empresa real (telas internas)</Badge>
            )}
            {project.links?.demo && (
              <Button asChild variant="default">
                <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                  Acessar demonstração
                </a>
              </Button>
            )}
          </div>
        </div>
      </article>
      {demoWide && (
        <section className="project-demo" aria-labelledby="video-titulo">
          <h2 id="video-titulo">Veja funcionando</h2>
          <DemoVideo
            wide={demoWide}
            tall={demoTall ?? demoWide}
            label={`Demonstração em vídeo do projeto ${project.title}.`}
          />
        </section>
      )}
      {others.docs.length > 0 && (
        <nav className="more" aria-labelledby="mais-titulo">
          <h2 id="mais-titulo">Outros projetos</h2>
          <ul>
            {others.docs.map((other) => (
              <li key={other.slug}>
                <Link href={`/projetos/${other.slug}`}>{other.title}</Link>
                {other.result && <span className="more-res">{other.result}</span>}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  )
}
