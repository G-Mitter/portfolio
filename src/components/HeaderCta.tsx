'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Props = {
  whatsapp: string | null
  products: { path: string; name: string; href: string | null }[]
}

/**
 * Botão verde do cabeçalho. Na página de um produto ele fala desse produto, para não competir
 * com o botão da página. É do navegador porque o cabeçalho é um só para o site inteiro.
 */
export function HeaderCta({ whatsapp, products }: Props) {
  const path = usePathname()
  const product = products.find((p) => p.path === path)
  if (!whatsapp) return <Link className="sh-cta" href="/#contato">Contato</Link>
  return (
    <a className="sh-cta" href={product?.href ?? whatsapp} target="_blank" rel="noopener noreferrer">
      <span className="long">{product ? `Conhecer o ${product.name}` : 'Pedir diagnóstico grátis'}</span>
      <span className="short">{product ? 'Quero conhecer' : 'Diagnóstico grátis'}</span>
    </a>
  )
}
