/**
 * Projetos que aparecem só na página /carreira (para recrutadores), fora do catálogo do cliente (/portfolio).
 * São projetos de estudo, pessoais ou de TI interna: mostram o que você sabe fazer,
 * mas não respondem à pergunta do cliente ("isso resolve o meu problema?").
 * Para mudar, é só incluir ou tirar o endereço (slug) do projeto aqui.
 */
export const RECRUITER_ONLY_SLUGS = ['not-chicken', 'portfolio', 'wincorretor', 'portal-de-ti']

export function isRecruiterOnly(slug: string | null | undefined): boolean {
  return RECRUITER_ONLY_SLUGS.includes(slug ?? '')
}

/** Para quem a página fala: o cliente (catálogo) ou o recrutador (/carreira). */
export type Audience = 'client' | 'recruiter'
