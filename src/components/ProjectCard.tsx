import Link from 'next/link'

import type { Project } from '@/payload-types'
import { CATEGORY_LABELS } from '@/lib/labels'
import { TechBadge } from '@/components/TechBadge'
import { PostTile } from './PostTile'

/**
 * Cartão de projeto do feed do /portfolio:
 * capa, categoria, nome, resumo, até 4 tecnologias e a ação, tudo dentro do mesmo contorno.
 * `catalog` (página /projetos, para clientes): mostra o resultado à vista e esconde as tecnologias.
 */
export function ProjectCard({ project, catalog = false }: { project: Project; catalog?: boolean }) {
  return (
    <article className="card">
      {/* A capa é só um atalho para quem usa mouse ou toque; teclado e leitor de tela usam o título. */}
      <PostTile project={project} decorative />
      <div className="card-body">
        <p className="card-cat">{CATEGORY_LABELS[project.category]}</p>
        <h3>
          <Link href={`/projetos/${project.slug}`}>{project.title}</Link>
        </h3>
        {catalog && project.result && <p className="card-result">{project.result}</p>}
        <p className="card-sum">{project.summary}</p>
        {!catalog && project.stack.length > 0 && (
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
