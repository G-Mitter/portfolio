import Link from 'next/link'

import { PRODUCTS } from '@/lib/products'

/** Os produtos com logo e uma linha de texto, cada um levando à sua página. `except` tira a página atual da lista. */
export function ProductLinks({ except }: { except?: string }) {
  return (
    <ul className="prod-links">
      {PRODUCTS.filter((p) => p.slug !== except).map((p) => (
        <li key={p.slug}>
          <Link href={`/${p.slug}`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- SVG fixo, sem otimização */}
            <img src={p.logo.src} alt={p.name} width={p.logo.width} height={220} />
            <span>{p.short}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
