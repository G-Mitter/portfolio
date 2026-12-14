import Link from 'next/link'

import type { Project } from '@/payload-types'
import type { Audience } from '@/lib/audience'
import { CATEGORY_LABELS } from '@/lib/labels'
import { TechBadge } from '@/components/TechBadge'
import { PostTile } from './PostTile'

/**
 * Cartão de projeto do feed: capa, o resultado (o que o cliente quer saber, sempre à vista),
 * nome, resumo e a ação, tudo dentro do mesmo contorno.
 * As tecnologias só aparecem para o recrutador (/portfolio): para o cliente são jargão.
 */
export function ProjectCard({ project, audience = 'client' }: { project: Project; audience?: Audience }) {
  return (
    <article className="card">
      {/* A capa é só um atalho para quem usa mouse ou toque; teclado e leitor de tela usam o título. */}
      <PostTile project={project} decorative audience={audience} />
      <div className="card-body">
        <p className="card-cat">{CATEGORY_LABELS[project.category]}</p>
        {project.result && <p className="card-res">{project.result}</p>}
        <h3>
          <Link href={`/projetos/${project.slug}`}>{project.title}</Link>
        </h3>
        <p className="card-sum">{project.summary}</p>
        {audience === 'recruiter' && project.stack.length > 0 && (
          <div className="chips">
            {project.stack.slice(0, 4).map((tech) => (
              <TechBadge key={tech} name={tech} />
            ))}
          </div>
        )}
        <Link className="card-go" href={`/projetos/${project.slug}`} aria-label={`Ver projeto ${project.title}`}>
          Ver projeto →
        </Link>
      </div>
    </article>
  )
}
