import { ProductLinks } from '@/components/ProductLinks'
import { serviceMessage, whatsappUrl } from '@/lib/whatsapp'

// Os serviços ficam aqui no código (não no /admin). `examples` leva ao grupo do mesmo nome em /projetos.
const SERVICES = [
  {
    title: 'Automações',
    text: 'Robôs e sistemas que fazem sozinhos o trabalho manual: cargas, conferências, planilhas e relatórios.',
    examples: '/projetos#automacoes',
  },
  {
    title: 'Criação de sites',
    text: 'Site profissional para a sua empresa aparecer no Google e receber pedidos pelo WhatsApp, rápido no celular e fácil de atualizar.',
    examples: '/projetos#sites',
  },
  {
    title: 'Suporte técnico',
    text: 'Cuido da TI da sua empresa: computadores, rede, impressoras e sistemas. Quando algo para, você fala direto comigo.',
    examples: '/projetos#suporte',
  },
  {
    title: 'Atendimento no WhatsApp com IA',
    text: 'Um atendente que responde clientes e agenda horários o dia todo, para clínicas, salões e lojas.',
    examples: undefined,
  },
]

/**
 * "Como posso ajudar": os 3 serviços principais, mais o atendimento no WhatsApp com IA.
 * Cada um tem o link para pedir pelo WhatsApp (a mensagem já diz o serviço) e, quando há casos, para ver exemplos.
 */
export function Services({ phone, name }: { phone: string | null | undefined; name: string }) {
  return (
    <section className="services band band-white" aria-labelledby="servicos-titulo">
      <h2 id="servicos-titulo">Como posso ajudar</h2>
      <ul>
        {SERVICES.map((service) => {
          const whatsapp = whatsappUrl(phone, serviceMessage(name, service.title.toLowerCase()))
          return (
            <li key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <div className="svc-links">
                {service.examples && <a href={service.examples}>Ver exemplos →</a>}
                <a href={whatsapp ?? '#contato'} {...(whatsapp && { target: '_blank', rel: 'noopener noreferrer' })}>
                  Pedir pelo WhatsApp →
                </a>
              </div>
            </li>
          )
        })}
      </ul>
      <h2 className="prod-title">Conheça os produtos</h2>
      <ProductLinks />
    </section>
  )
}
