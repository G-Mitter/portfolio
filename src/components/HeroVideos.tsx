'use client'

import { useEffect, useRef } from 'react'

/**
 * Os dois vídeos do topo: o largo (computador) e o vertical (celular). O CSS esconde um deles.
 * Sem o atributo autoplay, o vídeo escondido não baixa nada; aqui só o que está à vista começa a tocar.
 * Quem pediu "reduzir movimento" no aparelho vê só a primeira imagem (poster), parada.
 */
export function HeroVideos() {
  const wide = useRef<HTMLVideoElement>(null)
  const tall = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const phone = matchMedia('(max-width: 1100px)')
    const play = () => {
      const [on, off] = phone.matches ? [tall.current, wide.current] : [wide.current, tall.current]
      off?.pause()
      on?.play().catch(() => {})
    }
    play()
    phone.addEventListener('change', play)
    return () => phone.removeEventListener('change', play)
  }, [])

  return (
    <>
      <video ref={wide} className="intro-video wide" src="/videos/topo-largo.mp4" poster="/videos/topo-largo-poster.png" muted loop playsInline preload="none" aria-hidden="true" />
      <video ref={tall} className="intro-video tall" src="/videos/topo-vertical.mp4" poster="/videos/topo-vertical-poster.jpg" muted loop playsInline preload="none" aria-hidden="true" />
    </>
  )
}
