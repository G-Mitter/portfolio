import { Button } from '@/components/ui/button'
import { ContactForm } from './ContactForm'

type Props = {
  /** Link do WhatsApp já pronto (ou null se não houver número no /admin). */
  whatsapp: string | null
  /** Número escrito por extenso, ex.: "(31) 99510-0074" (ou null). */
  phone?: string | null
  email?: string | null
  /** Slug do projeto quando a pessoa veio de "Quer algo parecido?". */
  source?: string
}

/**
 * Chamada para clientes no fim da página.
 * O WhatsApp é o caminho principal (botão verde e o número escrito, para quem prefere ligar
 * ou não usa o WhatsApp no computador); o formulário fica como alternativa para quem prefere escrever.
 * O id="contato" permite levar a pessoa direto para cá com o link /#contato.
 */
export function ContactSection({ whatsapp, phone, email, source }: Props) {
  return (
    <section id="contato" className="contact-cta band band-dark" aria-labelledby="contato-titulo">
      <div className="contact-intro">
        <h2 id="contato-titulo">Vamos conversar sobre a sua empresa?</h2>
        <p>
          Tem um processo manual tomando tempo da sua equipe? Me conte em poucas linhas. Eu respondo com uma ideia de como automatizar ou
          resolver, sem compromisso.
        </p>
        {whatsapp && (
          <div className="contact-wa">
            <Button asChild size="lg" variant="whatsapp">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                Pedir diagnóstico grátis no WhatsApp
              </a>
            </Button>
            {phone && (
              <p>
                ou ligue: <a href={`tel:+55${phone.replace(/\D/g, '')}`}>{phone}</a>
              </p>
            )}
          </div>
        )}
        <p className="contact-alt">
          Prefere escrever? Deixe o problema no formulário
          {email && (
            <>
              {' '}ou mande para <a href={`mailto:${email}`}>{email}</a>
            </>
          )}
          .
        </p>
      </div>
      <ContactForm source={source} />
    </section>
  )
}
