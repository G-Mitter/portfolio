import { Button } from '@/components/ui/button'

type Props = {
  /** Link do WhatsApp já pronto (ou null se não houver número no /admin). */
  whatsapp: string | null
  /** Número escrito por extenso, ex.: "(31) 99510-0074" (ou null). */
  phone?: string | null
  email?: string | null
  /** Página de produto: a chamada e o botão falam dele, não do diagnóstico. */
  product?: string
  /** Como o texto chama o negócio do cliente ("empresa", "clínica"). */
  business?: string
}

/**
 * Chamada para clientes no fim da página: bloco azul com o botão do WhatsApp, o número escrito
 * (para quem prefere ligar) e o QR para quem está no computador e quer abrir a conversa no celular.
 * O QR é um arquivo fixo (public/qr-whatsapp.svg) do número (31) 99510-0074: se o número mudar, gere outro.
 * O id="contato" permite levar a pessoa direto para cá com o link /#contato.
 */
export function ContactSection({ whatsapp, phone, email, product, business = 'empresa' }: Props) {
  return (
    <section id="contato" className="contact-cta band band-blue" aria-labelledby="contato-titulo" data-onde="contato">
      <div className="contact-intro">
        <h2 id="contato-titulo">{product ? `Quer ver o ${product} na sua ${business}?` : 'Vamos conversar sobre a sua empresa?'}</h2>
        <p>
          {product
            ? `Me conte em poucas linhas o que a sua ${business} faz. Eu mostro o sistema funcionando e digo se ele serve para você, sem compromisso.`
            : 'Tem um processo manual tomando tempo da sua equipe? Me conte em poucas linhas. Eu respondo com uma ideia de como automatizar ou resolver, sem compromisso.'}
        </p>
        {whatsapp && (
          <div className="contact-wa">
            <Button asChild size="lg" variant="whatsapp" className="btn-wa inline-flex min-h-[54px] items-center rounded-xl px-6 text-[17px] font-extrabold">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                {product ? `Quero conhecer o ${product}` : 'Pedir diagnóstico grátis'}
              </a>
            </Button>
            {phone && (
              <p>
                ou ligue: <a href={`tel:+55${phone.replace(/\D/g, '')}`}>{phone}</a>
              </p>
            )}
          </div>
        )}
        {email && (
          <p className="contact-alt">
            Prefere escrever? Mande para <a href={`mailto:${email}`}>{email}</a>.
          </p>
        )}
      </div>
      {whatsapp && (
        <figure className="contact-qr">
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG fixo, sem otimização */}
          <img src="/qr-whatsapp.svg" alt="QR code para abrir a conversa no WhatsApp" width={190} height={190} />
          <figcaption>Aponte a câmera do celular</figcaption>
        </figure>
      )}
    </section>
  )
}
