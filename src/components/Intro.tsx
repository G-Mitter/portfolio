import Image from 'next/image'
import Link from 'next/link'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { IntroDemo } from '@/components/IntroDemo'
import { contactMessage, whatsappUrl } from '@/lib/whatsapp'
import type { Profile } from '@/payload-types'

/**
 * Topo da página inicial: quem é, o que resolve e uma única ação (agendar o diagnóstico).
 * Faixa escura de ponta a ponta: texto à esquerda e, à direita, um exemplo do que o robô entrega
 * (carrossel de exemplos, dados fictícios). Uma foto pequena ao lado do nome mostra desde o início quem atende;
 * a foto grande fica na seção "Quem faz", mais abaixo.
 * O selo "Disponível" fica no canto superior direito. No celular, o exemplo vem depois do texto.
 */
export function Intro({ profile, projectCount }: { profile: Profile; projectCount: number }) {
  const whatsapp = whatsappUrl(profile.links?.whatsapp, contactMessage(profile.name))

  return (
    <header className="intro">
      {profile.available && (
        <Badge asChild variant="available" className="available">
          <a href="#contato">
            <i aria-hidden="true" />
            Disponível para projetos
          </a>
        </Badge>
      )}
      <div className="intro-text">
        <p className="intro-name">
          <Image className="intro-avatar" src="/guilherme-recorte.png" alt="" width={44} height={44} priority />
          {profile.name} · {profile.role}
          {profile.location && <span className="loc"> · {profile.location}</span>}
        </p>
        {/* A promessa é o título da página (h1): é o que o Google e o leitor de tela anunciam primeiro. */}
        <h1 className="lead">{profile.bio || profile.name}</h1>
        {profile.support && <p className="support">{profile.support}</p>}
        {/* Números que provam o trabalho, os mesmos do topo do portfólio. */}
        <ul className="stats">
          <li>
            <b>{projectCount}</b> <span>projetos</span>
          </li>
          {profile.stats?.map((stat) => (
            <li key={stat.id ?? stat.label}>
              <b>{stat.value}</b> <span>{stat.label}</span>
            </li>
          ))}
        </ul>
        {/* O botão de destaque leva ao contato (WhatsApp, ou o formulário se não houver número):
            é a ação que a página quer. Ver os projetos fica como segunda opção. */}
        <div className="p-actions">
          {whatsapp ? (
            <Button asChild size="lg" variant="whatsapp">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                Pedir diagnóstico grátis no WhatsApp
              </a>
            </Button>
          ) : (
            <Button asChild size="lg" variant="default">
              <a href="#contato">Falar sobre meu projeto</a>
            </Button>
          )}
          <Button asChild size="lg" className="border-primary">
            <Link href="/portfolio">Ver meus projetos</Link>
          </Button>
        </div>
        <p className="intro-note">Sem compromisso. Preço fechado antes de começar.</p>
      </div>
      <IntroDemo />
    </header>
  )
}
