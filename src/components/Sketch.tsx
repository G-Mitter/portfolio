import type { Product } from '@/lib/products'

type Props = { kind: Product['problem']['sketch']['kind']; rows: Product['problem']['sketch']['before'] }

/** Desenho do problema de cada produto: pessoas por dia (semana), mensagens (conversa) ou linhas com valor (lista). */
export function Sketch({ kind, rows }: Props) {
  return (
    <figure className={`sketch sketch-${kind}`}>
      {kind === 'semana' && <figcaption>Pessoas na loja (exemplo)</figcaption>}
      <dl>
        {rows.map((row) => (
          <div key={row.label} className={row.bad ? 'bad' : undefined}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
    </figure>
  )
}
