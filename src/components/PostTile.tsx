import Link from 'next/link'

import type { Project } from '@/payload-types'
import type { Audience } from '@/lib/audience'
import { STATUS_LABELS } from '@/lib/labels'
import { PostCover } from './PostCover'

/**
 * Um quadrado do feed: capa e, se for o caso, os selos "Em destaque" e "Em andamento".
 * "Concluído" não ganha selo (é o normal; o selo em todos os cartões só fazia ruído).
 * Para o recrutador, o hover mostra as tecnologias. O resultado fica sempre visível no corpo do cartão.
 * `decorative`: quando o cartão já tem título e botão com o mesmo link, a capa sai da ordem do teclado.
 */
export function PostTile({
  project,
  decorative = false,
  audience = 'client',
}: {
  project: Project
  decorative?: boolean
  audience?: Audience
}) {
  return (
    <Link
      href={`/projetos/${project.slug}`}
      className="post"
      aria-label={`${project.title}, ${STATUS_LABELS[project.progress]}`}
      {...(decorative && { tabIndex: -1, 'aria-hidden': true })}
    >
      <PostCover project={project} />
      {project.pinned && <span className="pin">Em destaque</span>}
      {project.progress !== 'done' && (
        <span className="badge">
          <i className={`dot-${project.progress}`} />
          {STATUS_LABELS[project.progress]}
        </span>
      )}
      {audience === 'recruiter' && project.stack.length > 0 && (
        <span className="hover">
          <span className="hover-stack">
            {project.stack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </span>
        </span>
      )}
    </Link>
  )
}
