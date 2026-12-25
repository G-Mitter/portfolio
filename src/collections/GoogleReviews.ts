import type { CollectionConfig, PayloadHandler } from 'payload'

import { newOnTop } from '../hooks/newOnTop'
import { type ApiReview, reviewCutoff, toReview } from '../lib/googleReviews'

const loggedIn = ({ req }: { req: { user?: unknown } }) => Boolean(req.user)
const readOnly = { readOnly: true }

/**
 * Avaliações do Perfil da Empresa no Google. Quem cria e atualiza é a rotina
 * /api/google-reviews/sincronizar, uma vez por dia (Vercel).
 * No /admin dá para ocultar uma avaliação e arrastar para mudar a ordem.
 */
export const GoogleReviews: CollectionConfig = {
  slug: 'google-reviews',
  labels: { singular: 'Avaliação do Google', plural: 'Avaliações do Google' },
  admin: {
    useAsTitle: 'nome',
    defaultColumns: ['nome', 'estrelas', 'comentario', 'oculta'],
    description: 'Vêm do Google sozinhas, uma vez por dia. Marque "Ocultar" nas que não quer no site e arraste para ordenar.',
  },
  orderable: true,
  hooks: { beforeChange: [newOnTop] },
  // Não dá para apagar no painel: a rotina traria de volta no dia seguinte, sem a marca de oculta.
  access: { read: loggedIn, create: () => false, update: loggedIn, delete: () => false },
  fields: [
    { name: 'oculta', label: 'Ocultar do site', type: 'checkbox', defaultValue: false },
    { name: 'nome', label: 'Nome', type: 'text', admin: readOnly },
    { name: 'estrelas', label: 'Estrelas', type: 'number', admin: readOnly },
    { name: 'comentario', label: 'Comentário', type: 'textarea', admin: readOnly },
    { name: 'publicadoEm', label: 'Publicada em', type: 'date', admin: readOnly },
    { name: 'reviewId', label: 'Id no Google', type: 'text', required: true, unique: true, index: true, admin: readOnly },
    { name: 'fotoUrl', label: 'Foto', type: 'text', admin: readOnly },
    { name: 'link', label: 'Perfil no Google Maps', type: 'text', admin: readOnly },
    { name: 'atualizadoEm', label: 'Buscada em', type: 'date', admin: readOnly },
  ],
  endpoints: [{ path: '/sincronizar', method: 'get', handler: (req) => sync(req) }],
}

const json = (body: unknown, status = 200) => Response.json(body, { status })

async function sync(req: Parameters<PayloadHandler>[0]) {
  // Mesmo segredo das outras rotinas: a Vercel manda "Authorization: Bearer <CRON_SECRET>".
  if (!process.env.CRON_SECRET || req.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`)
    return json({ error: 'Não autorizado.' }, 401)
  const { payload } = req

  // Apaga o conteúdo vencido (30 dias sem renovar), mas mantém a linha para não perder "oculta" e a ordem.
  await payload.update({
    collection: 'google-reviews',
    where: { atualizadoEm: { less_than: reviewCutoff() } },
    data: { nome: null, fotoUrl: null, estrelas: null, comentario: null, publicadoEm: null, atualizadoEm: null },
  })

  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN } = process.env
  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !GOOGLE_REFRESH_TOKEN)
    return json({ error: 'Faltam as variáveis GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET e GOOGLE_REFRESH_TOKEN na Vercel.' }, 400)

  const call = async (url: string, init?: RequestInit) => {
    const res = await fetch(url, { ...init, cache: 'no-store' })
    const body = await res.json().catch(() => ({}))
    if (!res.ok) throw new Error(body?.error?.message ?? body?.error_description ?? `O Google respondeu ${res.status}`)
    return body
  }

  try {
    const { access_token } = await call('https://oauth2.googleapis.com/token', {
      method: 'POST',
      body: new URLSearchParams({
        client_id: GOOGLE_CLIENT_ID,
        client_secret: GOOGLE_CLIENT_SECRET,
        refresh_token: GOOGLE_REFRESH_TOKEN,
        grant_type: 'refresh_token',
      }),
    })
    const get = (url: string) => call(url, { headers: { Authorization: `Bearer ${access_token}` } })

    // ponytail: o primeiro perfil da primeira conta; com mais de um, guardar o id numa variável.
    const account = (await get('https://mybusinessaccountmanagement.googleapis.com/v1/accounts')).accounts?.[0]?.name
    if (!account) throw new Error('A conta do Google não tem Perfil da Empresa.')
    const location = (await get(`https://mybusinessbusinessinformation.googleapis.com/v1/${account}/locations?readMask=name,metadata`)).locations?.[0]
    if (!location) throw new Error('Nenhum perfil encontrado nesta conta.')

    const reviews: ApiReview[] = []
    let pageToken = ''
    do {
      const page = await get(`https://mybusiness.googleapis.com/v4/${account}/${location.name}/reviews?pageSize=50${pageToken && `&pageToken=${encodeURIComponent(pageToken)}`}`)
      reviews.push(...(page.reviews ?? []))
      pageToken = page.nextPageToken ?? ''
    } while (pageToken)

    // Só nota, sem texto, não vira cartão. Das mais antigas para as novas: cada nova entra no topo.
    const found = reviews.map(toReview).filter((r) => r.comentario).reverse()
    const atualizadoEm = new Date().toISOString()
    for (const review of found) {
      const data = { ...review, link: location.metadata?.mapsUri ?? null, atualizadoEm }
      const { docs } = await payload.find({ collection: 'google-reviews', where: { reviewId: { equals: review.reviewId } }, limit: 1, depth: 0 })
      if (docs[0]) await payload.update({ collection: 'google-reviews', id: docs[0].id, data })
      else await payload.create({ collection: 'google-reviews', data })
    }

    // Apagada (ou sem texto) no Google sai daqui. Resposta vazia não apaga nada, por segurança.
    if (found.length) await payload.delete({ collection: 'google-reviews', where: { reviewId: { not_in: found.map((r) => r.reviewId) } } })

    return json({ avaliacoes: found.length })
  } catch (error) {
    const message = (error as Error).message
    payload.logger.error(`Avaliações do Google: ${message}`)
    return json({ error: message }, 502)
  }
}
