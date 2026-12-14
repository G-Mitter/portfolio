type Item = { id: number; link?: string | null; capaUrl?: string | null }

/** Faixa "Últimos posts do Instagram": capas já copiadas para o Blob pela sincronização, sem script de terceiros. */
export function InstagramStrip({ items, profileUrl }: { items: Item[]; profileUrl: string | null }) {
  if (items.length === 0) return null
  // O @ vem do próprio link do perfil (instagram.com/guimitter -> @guimitter).
  const handle = profileUrl?.match(/instagram\.com\/([^/?#]+)/)?.[1]
  return (
    <section className="ig-strip band band-light" aria-labelledby="ig-titulo">
      <h2 id="ig-titulo">{handle ? `Dicas de automação no @${handle}` : 'Últimos posts do Instagram'}</h2>
      <ul>
        {items.map((m, i) => (
          <li key={m.id}>
            <a href={m.link ?? profileUrl ?? '#'} target="_blank" rel="noopener noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.capaUrl!} alt={`Post ${i + 1} de ${items.length} no Instagram${handle ? ` @${handle}` : ''}`} loading="lazy" />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </li>
        ))}
      </ul>
      {profileUrl && (
        <a className="ig-follow" href={profileUrl} target="_blank" rel="noopener noreferrer">
          {handle ? `Seguir @${handle} no Instagram ↗` : 'Seguir no Instagram ↗'}<span className="sr-only"> (abre em nova aba)</span>
        </a>
      )}
    </section>
  )
}
