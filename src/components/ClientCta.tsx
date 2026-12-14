import { Button } from '@/components/ui/button'

/**
 * Faixa final do catálogo (/portfolio): quem viu os projetos e se reconheceu encontra aqui
 * o próximo passo (diagnóstico grátis no WhatsApp), o número escrito e o Instagram.
 * Os 3 passos respondem "e depois que eu chamar, o que acontece?" sem sair da página.
 */
const STEPS = [
  'Você me mostra o processo manual no WhatsApp.',
  'Diagnóstico grátis de 30 min para ver se dá para automatizar.',
  'Proposta com prazo e preço fechado. Metade no início, metade funcionando.',
]

type Props = {
  whatsapp: string | null
  phone: string | null
  instagram: string | null
}

export function ClientCta({ whatsapp, phone, instagram }: Props) {
  const handle = instagram?.match(/instagram\.com\/([^/?#]+)/)?.[1]

  return (
    <section id="contato" className="client-cta band band-dark" aria-labelledby="cta-titulo">
      <h2 id="cta-titulo">Tem um processo manual parecido?</h2>
      <ol>
        {STEPS.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <div className="contact-wa">
        <Button asChild size="lg" variant={whatsapp ? 'whatsapp' : 'default'}>
          <a href={whatsapp ?? '/#contato'} {...(whatsapp && { target: '_blank', rel: 'noopener noreferrer' })}>
            Quero meu diagnóstico grátis
          </a>
        </Button>
        {phone && (
          <p>
            ou ligue: <a href={`tel:+55${phone.replace(/\D/g, '')}`}>{phone}</a>
          </p>
        )}
      </div>
      {instagram && (
        <p className="client-cta-ig">
          Veja processos como esses explicados nos Reels:{' '}
          <a href={instagram} target="_blank" rel="noopener noreferrer">
            {handle ? `@${handle}` : 'Instagram'} ↗<span className="sr-only"> (abre em nova aba)</span>
          </a>
        </p>
      )}
    </section>
  )
}
