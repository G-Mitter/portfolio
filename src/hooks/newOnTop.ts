import type { CollectionBeforeChangeHook, CollectionSlug } from 'payload'
import { generateKeyBetween } from 'payload/shared'

/**
 * Para coleções `orderable`: por padrão o Payload coloca um documento novo no FIM da lista.
 * Aqui ele entra no TOPO, com um `_order` menor que o do primeiro.
 * `_order` usa "índices fracionários": textos que sempre têm um valor entre dois outros.
 */
export const newOnTop: CollectionBeforeChangeHook = async ({ collection, data, operation, req }) => {
  if (operation !== 'create' || data._order) return data

  const first = await req.payload.find({
    collection: collection.slug as CollectionSlug,
    depth: 0,
    draft: true,
    limit: 1,
    pagination: false,
    req,
    sort: '_order',
    where: { _order: { exists: true } },
  })
  data._order = generateKeyBetween(null, (first.docs[0] as { _order?: string } | undefined)?._order ?? null)
  return data
}
