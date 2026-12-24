import type { ReactNode } from 'react'

// Os 3 passos ficam aqui no código; as condições (preço fechado, 50%/50%, 30 dias) vêm logo abaixo, em Offer.
type Step = { title: string; description: string }

const STEPS: Step[] = [
  {
    title: 'Diagnóstico grátis',
    description:
      'Uma conversa online de 30 minutos para entender o processo, quem vai usar e o que já foi tentado. Você sai com o preço fechado.',
  },
  {
    title: 'Protótipo',
    description: 'Antes de construir tudo, envio um protótipo para você ver funcionando, opinar e pedir mudanças.',
  },
  {
    title: 'Entrega e suporte',
    description: 'Coloco no ar e treino quem vai usar. Você fala comigo direto, sem intermediários.',
  },
]

/**
 * "Como funciona": o que acontece depois que o cliente entra em contato, em 3 passos.
 * A página de produto passa os próprios passos (a compra) e o botão em `children`.
 * Usa <ol> porque a ordem importa; o número vem do CSS.
 */
type Props = { intro?: string; steps?: Step[]; children?: ReactNode }

export function Process({ intro = 'Do primeiro contato à entrega.', steps = STEPS, children }: Props) {
  return (
    <section className="process band band-light" aria-labelledby="processo-titulo">
      <h2 id="processo-titulo">Como funciona</h2>
      <p>{intro}</p>
      <ol>
        {steps.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
      {children}
    </section>
  )
}
