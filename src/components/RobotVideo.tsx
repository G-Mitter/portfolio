'use client'

import { useEffect, useRef, useState } from 'react'

import { useMedia } from '@/components/DemoVideo'

/**
 * Vídeo de um robô trabalhando: toca uma vez quando aparece na tela e para no resultado.
 * Um botão pausa, continua ou mostra de novo. Quem pediu "reduzir movimento" só toca se quiser.
 */
export function RobotVideo({ name, label }: { name: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const still = useMedia('(prefers-reduced-motion: reduce)') !== false // null (servidor) começa parado
  const [state, setState] = useState<'paused' | 'playing' | 'ended'>('paused')
  const stopped = useRef(false) // pausado pela pessoa: rolar a página não volta a tocar

  useEffect(() => {
    const video = ref.current
    if (!video || still) return
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause()
        else if (!video.ended && !stopped.current) video.play().catch(() => {})
      },
      { threshold: 0.5 },
    )
    watcher.observe(video)
    return () => watcher.disconnect()
  }, [still])

  const toggle = () => {
    const video = ref.current
    if (!video) return
    stopped.current = !video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <>
      <video
        ref={ref}
        src={`/videos/robo-${name}.mp4`}
        poster={`/videos/robo-${name}-poster.jpg`}
        width={1080}
        height={1350}
        muted
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setState('playing')}
        onPause={(e) => setState(e.currentTarget.ended ? 'ended' : 'paused')}
        onEnded={() => setState('ended')}
      />
      <button type="button" className="demo-pause" onClick={toggle}>
        {state === 'playing' ? 'Pausar' : state === 'ended' ? 'Ver de novo' : 'Tocar'}
      </button>
    </>
  )
}
