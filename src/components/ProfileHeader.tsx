import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { instagramUrl } from '@/lib/instagram'
import { contactMessage, whatsappUrl } from '@/lib/whatsapp'
import type { Profile } from '@/payload-types'

type Props = {
  profile: Profile
  projectCount: number
}

/** Para quem o Guilherme trabalha: substitui o cargo ("Desenvolvedor de...") no topo do catálogo do cliente. */
const OFFER = 'Automação de processos para redes de lojas, contabilidades, distribuidoras e clínicas'

/**
 * Topo do /portfolio, o catálogo para o cliente: a promessa (h1), para quem é, os números,
 * um único botão principal (diagnóstico grátis no WhatsApp) e o Instagram.
 * LinkedIn, GitHub, currículo e e-mail ficam na página /carreira (para recrutadores).
 */
export function ProfileHeader({ profile, projectCount }: Props) {
  const instagram = instagramUrl(profile.links?.instagram)
  const handle = instagram?.match(/instagram\.com\/([^/?#]+)/)?.[1]
  const whatsapp = whatsappUrl(profile.links?.whatsapp, contactMessage(profile.name))

  return (
    <header className="profile">
      {/* Mesmo recorte sem fundo da home (public/); o disco azul e a animação vêm do CSS de .intro-photo. */}
      <div className="intro-photo p-photo">
        <Image
          src="/guilherme-recorte.png"
          alt={`Foto de ${profile.name}`}
          width={1086}
          height={1448}
          sizes="(max-width: 640px) 104px, 300px"
          priority
        />
      </div>
      <div className="p-info">
        <div className="p-head">
          {/* Nome e selo "Disponível" juntos; o selo liga e desliga no /admin. */}
          <div className="p-id">
            <p className="handle">{profile.handle ?? profile.name}</p>
            {profile.available && (
              <Badge asChild variant="available" className="available">
                <Link href="/#contato">
                  <i aria-hidden="true" />
                  Disponível para projetos
                </Link>
              </Badge>
            )}
          </div>
        </div>
        {/* A promessa é o título da página: é o que o cliente (e o Google) precisa ler primeiro. */}
        <h1 className="headline">{profile.bio || OFFER}</h1>
        <p className="bio">
          <span className="job">{OFFER}</span>
          {profile.location && (
            <>
              <br />
              <span className="loc">{profile.location}</span>
            </>
          )}
        </p>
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
        {/* Um botão principal só: o diagnóstico grátis. "Como funciona" fica como segunda opção. */}
        <div className="p-actions">
          {whatsapp ? (
            <Button asChild variant="whatsapp">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                Quero meu diagnóstico grátis
              </a>
            </Button>
          ) : (
            <Button asChild variant="default">
              <Link href="/#contato">Quero meu diagnóstico grátis</Link>
            </Button>
          )}
          <Button asChild>
            <Link href="/#processo-titulo">Como funciona</Link>
          </Button>
        </div>
        <p className="intro-note">Sem compromisso. Preço fechado antes de começar.</p>
        {instagram && (
          <p className="p-links">
            <a href={instagram} target="_blank" rel="noopener noreferrer">
              Veja os bastidores no Instagram{handle ? ` @${handle}` : ''}
            </a>
          </p>
        )}
      </div>
    </header>
  )
}
