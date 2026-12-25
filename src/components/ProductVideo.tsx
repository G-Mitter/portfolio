'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Vídeo do topo da página de produto (4:5, legenda já desenhada na imagem).
 * - Começa sozinho e mudo quando aparece na tela: sem `muted` e `playsInline` o celular não deixa.
 * - O aviso grande no meio diz que está sem som e some depois de uns segundos (CSS). A barra embaixo fica sempre.
 * - "Ouvir" recomeça do início com som. Quando acaba, para no último quadro, que tem o contato.
 * - Quem pediu "reduzir movimento" no aparelho vê a capa parada e escolhe se quer tocar.
 */
export function ProductVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [sound, setSound] = useState(false)
  const [playing, setPlaying] = useState(false)
  const paused = useRef(false) // a pessoa pausou: não voltar a tocar sozinho ao rolar a página

  useEffect(() => {
    const video = ref.current
    if (!video || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause()
        else if (!paused.current && !video.ended) video.play().catch(() => {})
      },
      { threshold: 0.25 },
    )
    watcher.observe(video)
    return () => watcher.disconnect()
  }, [])

  function listen() {
    const video = ref.current
    if (!video) return
    video.muted = false
    video.currentTime = 0
    paused.current = false
    setSound(true)
    video.play().catch(() => {})
  }

  function mute() {
    if (ref.current) ref.current.muted = true
    setSound(false)
  }

  function toggle() {
    const video = ref.current
    if (!video) return
    paused.current = !video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <div className="prod-video">
      <div className="pv-frame">
        <video
          ref={ref}
          src={src}
          poster={poster}
          muted
          loop={!sound}
          playsInline
          preload="none"
          aria-label={label}
          onClick={sound ? toggle : listen}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        {!sound && (
          <span className={playing ? 'pv-hint on' : 'pv-hint'} aria-hidden="true">
            <SoundIcon off />
            Vídeo sem som
            <small>Toque para ouvir</small>
          </span>
        )}
      </div>
      <div className="pv-bar">
        <button type="button" className="pv-sound" onClick={sound ? mute : listen}>
          <SoundIcon off={!sound} />
          {sound ? 'Tirar o som' : 'Ativar o som'}
        </button>
        <button type="button" onClick={toggle}>
          {playing ? 'Pausar' : 'Tocar'}
        </button>
      </div>
    </div>
  )
}

function SoundIcon({ off }: { off: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" />
      <path d={off ? 'M16 9.500l5 5m0-5l-5 5' : 'M15.500 9a4.200 4.200 0 0 1 0 6m2.700-8.700a8 8 0 0 1 0 11.400'} />
    </svg>
  )
}
