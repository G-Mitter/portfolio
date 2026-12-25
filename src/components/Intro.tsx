import Image from 'next/image'

import { ProductVideo } from '@/components/ProductVideo'
import { Button } from '@/components/ui/button'
import { diagnosticMessage, whatsappUrl } from '@/lib/whatsapp'
import type { Profile } from '@/payload-types'

/**
 * Topo da página inicial: o texto e, ao lado, o vídeo falado de apresentação (começa mudo).
 * O visitante vê, de uma vez: a promessa, o botão do diagnóstico grátis, o rosto de quem atende e os números.
 * No celular o texto vem primeiro e o vídeo logo abaixo (ver .intro no styles.css).
 * O título e o texto de apoio ficam aqui no código; o número do WhatsApp e o nome vêm do Perfil (/admin).
 */
export function Intro({ profile, projectCount }: { profile: Profile; projectCount: number }) {
  const whatsapp = whatsappUrl(profile.links?.whatsapp, diagnosticMessage(profile.name))
  const firstName = profile.name.split(' ')[0]

  return (
    <header className="intro" data-onde="topo">
      <div className="intro-text">
        <h1 className="lead">
          Menos trabalho repetido. <em>Mais tempo para vender.</em>
        </h1>
        <p className="support">
          Eu monto robôs que tiram o trabalho repetitivo da sua equipe: respondem clientes, conferem o caixa e montam relatórios sozinhos. Você não precisa
          entender de tecnologia.
        </p>
        <div className="intro-cta">
          {whatsapp ? (
            <Button asChild size="lg" variant="whatsapp" className="inline-flex min-h-[54px] items-center rounded-xl px-6 text-[17px] font-extrabold">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                Pedir diagnóstico grátis
              </a>
            </Button>
          ) : (
            <Button asChild size="lg" variant="default" className="inline-flex min-h-[54px] items-center rounded-xl px-6 text-[17px] font-extrabold">
              <a href="#contato">Pedir diagnóstico grátis</a>
            </Button>
          )}
          <div className="intro-who">
            <Image className="intro-avatar" src="/guilherme-rosto.jpg" alt={profile.name} width={52} height={52} priority unoptimized />
            <span>
              <b>Você fala direto comigo</b>
              {firstName}, de BH
            </span>
          </div>
        </div>
        <p className="intro-note">Sem compromisso. Preço fechado antes de começar.</p>
        <ul className="stats">
          <li>
            <b>1 manhã por dia</b> <span>economizada com um robô</span>
          </li>
          <li>
            <b>23 lojas</b> <span>usam os robôs todo dia</span>
          </li>
          <li>
            <b>{projectCount} projetos</b> <span>entregues e funcionando</span>
          </li>
        </ul>
      </div>
      <div className="intro-media">
        <ProductVideo
          src="/videos/home.mp4"
          poster="/videos/home-poster.jpg"
          label="Vídeo de apresentação: os robôs tiram o trabalho repetitivo da sua equipe, como responder clientes, montar a escala 5x2, conferir vendas e baixar os arquivos da contabilidade. Diagnóstico grátis. Dados fictícios."
        />
      </div>
    </header>
  )
}
