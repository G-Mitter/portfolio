'use client'

import { useEffect } from 'react'

/**
 * Conta os cliques nos links do WhatsApp (wa.me) de qualquer parte do site.
 * Um único ouvinte no documento, então botão novo já entra na conta, sem mexer nele.
 * Manda só o lugar do clique (ex.: "topo", "contato", "rodape") e a página, nunca dados da pessoa.
 * O aviso sai por sendBeacon, que não atrasa a abertura do WhatsApp.
 */
export function WhatsAppTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href*="wa.me/"]')
      if (!link) return
      const onde = link.closest('[data-onde]')?.getAttribute('data-onde') ?? link.closest('footer, header')?.tagName.toLowerCase() ?? 'pagina'
      navigator.sendBeacon?.(
        '/api/clique',
        new Blob([JSON.stringify({ path: location.pathname, onde })], { type: 'text/plain' }),
      )
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
