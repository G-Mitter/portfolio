import Image from 'next/image'

import { initials } from '@/lib/initials'
import type { GoogleReview, Profile } from '@/payload-types'

/** Endereço cru escrito no /admin vira link clicável ("Visitar site ↗"); só http(s). */
function linkify(text: string, named = false) {
  // "Nome https://site" (campo do cargo): o próprio nome vira o link.
  const withName = named ? text.match(/^(.+?)\s+(https?:\/\/\S+)$/) : null
  if (withName) {
    return (
      <a href={withName[2]} target="_blank" rel="noopener noreferrer">
        {withName[1]} ↗<span className="sr-only"> (abre em nova aba)</span>
      </a>
    )
  }
  return text.split(/(https?:\/\/\S+)/).map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer">
        Visitar site ↗<span className="sr-only"> (abre em nova aba)</span>
      </a>
    ) : (
      part
    ),
  )
}

/**
 * "Recomendações": o que outras pessoas dizem do seu trabalho, cadastrado em /admin > Perfil.
 * Fica logo antes do formulário: é a última coisa que o cliente lê antes de decidir escrever.
 * Usa <figure> + <blockquote> + <figcaption>, a forma do HTML de dizer "citação e quem disse".
 * Depois delas vêm as avaliações do Google (/admin > Avaliações do Google).
 * Sem nenhuma das duas, a seção some.
 */
export function Testimonials({ testimonials, reviews }: { testimonials: Profile['testimonials']; reviews: GoogleReview[] }) {
  if (!testimonials?.length && !reviews.length) return null
  const link = reviews.find((r) => r.link)?.link

  return (
    <section className="testimonials band band-white" aria-labelledby="recomendacoes-titulo">
      <h2 id="recomendacoes-titulo">Recomendações</h2>
      <ul>
        {testimonials?.map((item) => {
          const photo = typeof item.photo === 'object' ? item.photo : null
          return (
            <li key={item.id ?? item.name}>
              <figure>
                <blockquote>{linkify(item.quote)}</blockquote>
                <figcaption>
                  <span className="t-photo">
                    {photo?.url ? (
                      <Image src={photo.url} alt="" fill sizes="44px" />
                    ) : (
                      <span aria-hidden="true">{initials(item.name)}</span>
                    )}
                  </span>
                  <span>
                    <b>{item.name}</b>
                    {item.role && <small>{linkify(item.role, true)}</small>}
                  </span>
                </figcaption>
              </figure>
            </li>
          )
        })}
        {reviews.map((review) => (
          <li key={`google-${review.id}`}>
            <figure>
              <blockquote>{review.comentario}</blockquote>
              <figcaption>
                <span className="t-photo">
                  {review.fotoUrl ? (
                    // unoptimized: a foto é servida direto pelo Google, sem passar pelo otimizador.
                    <Image src={review.fotoUrl} alt="" fill unoptimized referrerPolicy="no-referrer" />
                  ) : (
                    <span aria-hidden="true">{initials(review.nome ?? '')}</span>
                  )}
                </span>
                <span>
                  <b>{review.nome}</b>
                  <small>
                    <span className="t-stars" aria-hidden="true">{'★'.repeat(review.estrelas ?? 0)}</span>
                    <span className="sr-only">{review.estrelas} de 5 estrelas,</span> no Google
                  </small>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {reviews.length > 0 && (
        <p className="t-note">
          As avaliações do Google mostradas aqui são uma seleção.
          {link && (
            <>
              {' '}
              <a href={link} target="_blank" rel="noopener noreferrer">
                Ver todas no Google ↗<span className="sr-only"> (abre em nova aba)</span>
              </a>
            </>
          )}
        </p>
      )}
    </section>
  )
}
