/** Funções puras das avaliações do Google; quem chama a API é a rotina /api/google-reviews/sincronizar. */

const STARS = { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5 } as const

/** Uma avaliação como a API do Perfil da Empresa (v4) devolve. */
export type ApiReview = {
  reviewId: string
  reviewer?: { displayName?: string; profilePhotoUrl?: string }
  starRating?: keyof typeof STARS
  comment?: string
  createTime?: string
}

/** O Google só deixa guardar o conteúdo por 30 dias: antes desta data, já venceu. */
export const reviewCutoff = (now = Date.now()) => new Date(now - 30 * 24 * 60 * 60 * 1000).toISOString()

/** A API junta a tradução automática ao texto. Fica só o que a pessoa escreveu. */
export function originalComment(comment = ''): string {
  const original = comment.split('(Original)')[1] ?? comment.split('(Translated by Google)')[0]
  return original.trim()
}

export const toReview = (r: ApiReview) => ({
  reviewId: r.reviewId,
  nome: r.reviewer?.displayName ?? 'Usuário do Google',
  fotoUrl: r.reviewer?.profilePhotoUrl ?? null,
  estrelas: r.starRating ? STARS[r.starRating] : null,
  comentario: originalComment(r.comment),
  publicadoEm: r.createTime ?? null,
})
