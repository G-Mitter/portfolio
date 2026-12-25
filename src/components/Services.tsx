import { serviceMessage, whatsappUrl } from '@/lib/whatsapp'

// Os serviços ficam aqui no código (não no /admin). `examples` leva ao grupo do mesmo nome em /projetos.
const SERVICES = [
  {
    title: 'Automações',
    icon: (
      // Robô: os olhos piscam e a luz da antena acende.
      <>
        <path className="draw" pathLength={1} d="M7 8h10a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-5a3 3 0 0 1 3-3z" />
        <path className="draw" pathLength={1} d="M12 8V5" />
        <path className="draw" pathLength={1} d="M9.5 16h5" />
        <circle className="i-light" cx="12" cy="3.6" r="1.4" />
        <g className="i-eyes">
          <circle cx="9" cy="12.4" r="1.2" />
          <circle cx="15" cy="12.4" r="1.2" />
        </g>
      </>
    ),
    text: 'Robôs e sistemas que fazem sozinhos o trabalho manual: cargas, conferências, planilhas e relatórios.',
    examples: '/projetos#automacoes',
  },
  {
    title: 'Criação de sites',
    icon: (
      // Janela do navegador: o cursor chega e clica.
      <>
        <path className="draw" pathLength={1} d="M5.5 4h13A2.5 2.5 0 0 1 21 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-11A2.5 2.5 0 0 1 5.5 4z" />
        <path className="draw" pathLength={1} d="M3 8.5h18" />
        <path className="draw" pathLength={1} d="M6.5 12.5h4M6.5 16h3" />
        <path className="i-cursor" d="M12.5 11.5l6 2.3-2.6 1.1-1.1 2.6z" />
      </>
    ),
    text: 'Site profissional para a sua empresa aparecer no Google e receber pedidos pelo WhatsApp, rápido no celular e fácil de atualizar.',
    examples: '/projetos#sites',
  },
  {
    title: 'Suporte técnico',
    icon: (
      // Monitor: a linha de sinal se desenha de novo.
      <>
        <path className="draw" pathLength={1} d="M5.5 4h13A2.5 2.5 0 0 1 21 6.5v7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 13.5v-7A2.5 2.5 0 0 1 5.5 4z" />
        <path className="draw" pathLength={1} d="M12 16v4M8.5 20h7" />
        <path className="draw i-signal" pathLength={1} d="M6 10.5h3l1.8-3.2 2.6 5.4 1.6-2.2h3" />
      </>
    ),
    text: 'Cuido da TI da sua empresa: computadores, rede, impressoras e sistemas. Quando algo para, você fala direto comigo.',
    examples: '/projetos#suporte',
  },
  {
    title: 'Atendimento no WhatsApp com IA',
    icon: (
      // Balão de conversa: os três pontos de quem está digitando.
      <>
        <path className="draw" pathLength={1} d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z" />
        <g className="i-dots">
          <circle cx="8.8" cy="11.5" r="1.2" />
          <circle cx="12.6" cy="11.5" r="1.2" />
          <circle cx="16.4" cy="11.5" r="1.2" />
        </g>
      </>
    ),
    text: 'Um atendente que responde clientes e agenda horários o dia todo, para clínicas, salões e lojas.',
    examples: undefined,
  },
]

/**
 * "Como posso ajudar": cada serviço é uma pílula com ícone animado; o toque abre o texto e os links.
 * <details> é nativo: abre pelo teclado e sem JavaScript, e o mesmo `name` deixa só uma aberta por vez.
 * A animação dos ícones fica no styles.css e não roda para quem pediu menos movimento no aparelho.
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
              <details name="servicos">
                <summary>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {service.icon}
                  </svg>
                  <h3>{service.title}</h3>
                </summary>
                <div className="svc-body">
                  <p>{service.text}</p>
                  <div className="svc-links">
                    {service.examples && <a href={service.examples}>Ver exemplos →</a>}
                    <a href={whatsapp ?? '#contato'} {...(whatsapp && { target: '_blank', rel: 'noopener noreferrer' })}>
                      Pedir pelo WhatsApp →
                    </a>
                  </div>
                </div>
              </details>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
