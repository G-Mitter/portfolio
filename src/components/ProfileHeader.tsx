import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { instagramUrl } from '@/lib/instagram'
import type { Profile } from '@/payload-types'

type Props = {
  profile: Profile
  projectCount: number
}

export function ProfileHeader({ profile, projectCount }: Props) {
  const resume = typeof profile.links?.resume === 'object' ? profile.links.resume : null
  const email = profile.links?.email
  const instagram = instagramUrl(profile.links?.instagram)

  // /portfolio é a página do recrutador: currículo e LinkedIn em destaque, o resto numa linha discreta.
  // O cliente tem a própria página (/projetos), com o diagnóstico grátis.
  const links = [
    { label: 'GitHub', href: profile.links?.github },
    { label: 'Instagram', href: instagram },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href))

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
            <h1 className="handle">{profile.handle ?? profile.name}</h1>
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
        {profile.bio && <p className="headline">{profile.bio}</p>}
        <p className="bio">
          {/* O nome já está no título acima; aqui só profissão e cidade, sem repetir. */}
          {profile.role && <span className="job">{profile.role}</span>}
          {profile.location && (
            <>
              {profile.role && <br />}
              <span className="loc">{profile.location}</span>
            </>
          )}
          {/* O e-mail aparece escrito por extenso para quem quiser copiar. */}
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
          {profile.stats?.map((stat) => (
            <li key={stat.id ?? stat.label}>
              <b>{stat.value}</b> <span>{stat.label}</span>
            </li>
          ))}
        </ul>
        <div className="p-actions">
          {resume?.url && (
            <Button asChild variant="default">
              <a href={resume.url} target="_blank" rel="noopener noreferrer">
                Currículo (PDF)
              </a>
            </Button>
          )}
          {profile.links?.linkedin && (
            <Button asChild variant="outline">
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </Button>
          )}
        </div>
        <p className="p-links">
          {links.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ))}
          <Link href="/projetos">Quer contratar uma automação? Veja os projetos →</Link>
        </p>
      </div>
    </header>
  )
}
