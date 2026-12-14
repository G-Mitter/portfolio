import Image from 'next/image'

import { Button } from '@/components/ui/button'
import { instagramUrl } from '@/lib/instagram'
import type { Profile } from '@/payload-types'

/**
 * Topo da página /carreira (para recrutadores): nome, cargo, cidade, e-mail escrito por extenso
 * e os links que o recrutador procura (currículo, LinkedIn, GitHub).
 * Usa as mesmas classes do topo do /portfolio, então o visual é o mesmo.
 */
export function CareerHeader({ profile, projectCount }: { profile: Profile; projectCount: number }) {
  const resume = typeof profile.links?.resume === 'object' ? profile.links.resume : null
  const email = profile.links?.email

  const links = [
    { label: 'LinkedIn', href: profile.links?.linkedin },
    { label: 'GitHub', href: profile.links?.github },
    { label: 'Instagram', href: instagramUrl(profile.links?.instagram) },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href))

  return (
    <header className="profile">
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
          <div className="p-id">
            <h1 className="handle">{profile.name}</h1>
          </div>
        </div>
        <p className="headline">
          Automação de processos, sistemas web e dados, com projetos em uso numa rede de 23 lojas.
        </p>
        <p className="bio">
          {profile.role && <span className="job">{profile.role}</span>}
          {profile.location && (
            <>
              {profile.role && <br />}
              <span className="loc">{profile.location}</span>
            </>
          )}
          {email && (
            <>
              <br />
              <a className="contact" href={`mailto:${email}`}>
                {email}
              </a>
            </>
          )}
        </p>
        <ul className="stats">
          <li>
            <b>{projectCount}</b> <span>projetos</span>
          </li>
        </ul>
        <div className="p-actions">
          {resume?.url && (
            <Button asChild variant="default">
              <a href={resume.url} target="_blank" rel="noopener noreferrer">
                Baixar currículo (PDF)
              </a>
            </Button>
          )}
          {email && (
            <Button asChild>
              <a href={`mailto:${email}`}>Enviar e-mail</a>
            </Button>
          )}
        </div>
        {links.length > 0 && (
          <p className="p-links">
            {links.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
          </p>
        )}
      </div>
    </header>
  )
}
