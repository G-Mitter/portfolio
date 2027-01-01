import { describe, expect, it } from 'vitest'

import { originalComment, reviewCutoff, toReview } from '@/lib/googleReviews'

describe('avaliações do Google', () => {
  it('fica só com o texto que a pessoa escreveu', () => {
    expect(originalComment('Muito bom!')).toBe('Muito bom!')
    expect(originalComment('Muito bom!\n\n(Translated by Google)\nVery good!')).toBe('Muito bom!')
    expect(originalComment('(Translated by Google) Muito bom!\n\n(Original)\nVery good!')).toBe('Very good!')
    expect(originalComment(undefined)).toBe('')
  })

  it('converte a resposta da API', () => {
    expect(toReview({ reviewId: 'a', starRating: 'FIVE', comment: 'Ótimo' })).toMatchObject({ estrelas: 5, nome: 'Usuário do Google', comentario: 'Ótimo' })
  })

  it('vence em 30 dias', () => {
    expect(reviewCutoff(Date.parse('2026-01-31T00:00:00Z'))).toBe('2026-01-01T00:00:00.000Z')
  })
})
