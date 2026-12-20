import Link from 'next/link'

/**
 * Marca [guimitter] em texto (JetBrains Mono): colchetes mais leves e na cor de destaque.
 * É texto e não imagem: carrega junto com a fonte e fica nítida em qualquer tamanho.
 * `onDark` é para fundo escuro (os colchetes ficam em azul claro).
 */
export function LogoMark({ href, onDark = false, label }: { href?: string; onDark?: boolean; label?: string }) {
  const mark = (
    <>
      <b aria-hidden="true">[</b>guimitter<b aria-hidden="true">]</b>
    </>
  )
  const className = onDark ? 'logo-mark on-dark' : 'logo-mark'
  if (!href) return <span className={className} role="img" aria-label={label ?? 'guimitter'}>{mark}</span>
  return (
    <Link href={href} className={className} aria-label={label ?? 'guimitter, página inicial'}>
      {mark}
    </Link>
  )
}
