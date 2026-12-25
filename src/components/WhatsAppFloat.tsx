'use client'

/**
 * Botão flutuante do WhatsApp (só no portfólio; na home o cabeçalho já tem o botão).
 *
 * Quando aparece: depois que o topo (.intro na home, .profile no portfólio) sai da tela (quem acabou de chegar já vê o botão grande dela).
 * Quando some: com o formulário de contato ou o rodapé à vista, para não cobrir campos nem links.
 * O IntersectionObserver avisa quando cada pedaço entra ou sai da tela, sem ouvir a rolagem inteira.
 */
import { useEffect, useState } from 'react'

import { WhatsAppIcon } from '@/components/WhatsAppIcon'

export function WhatsAppFloat({ href }: { href: string }) {
  const [pastIntro, setPastIntro] = useState(false)
  const [inContact, setInContact] = useState(false)
  const [inFooter, setInFooter] = useState(false)

  useEffect(() => {
    const intro = document.querySelector('.intro, .profile')
    const contact = document.querySelector('#contato')
    const watch = (el: Element | null, set: (visible: boolean) => void, invert = false) => {
      if (!el) return undefined
      const observer = new IntersectionObserver(([entry]) =>
        set(invert ? !entry.isIntersecting : entry.isIntersecting),
      )
      observer.observe(el)
      return observer
    }
    const footer = document.querySelector('.foot')
    const observers = [
      watch(intro, setPastIntro, true),
      watch(contact, setInContact),
      watch(footer, setInFooter),
    ]
    return () => observers.forEach((observer) => observer?.disconnect())
  }, [])

  const visible = pastIntro && !inContact && !inFooter

  return (
    <a
      className={visible ? 'wa-float on' : 'wa-float'}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <WhatsAppIcon />
    </a>
  )
}
