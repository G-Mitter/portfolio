import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { About } from '@/components/About'
import { ContactSection } from '@/components/ContactSection'
import { Faq } from '@/components/Faq'
import { Process } from '@/components/Process'
import { ProductLinks } from '@/components/ProductLinks'
import { ProductVideo } from '@/components/ProductVideo'
import { Sketch } from '@/components/Sketch'
import { Button } from '@/components/ui/button'
import { WhatsAppIcon } from '@/components/WhatsAppIcon'
import { PRODUCTS, type Shot } from '@/lib/products'
import { formatPhone, productMessage, whatsappUrl } from '@/lib/whatsapp'

type Props = { params: Promise<{ produto: string }> }

const findProduct = async (params: Props['params']) => {
  const { produto } = await params
  return PRODUCTS.find((p) => p.slug === produto)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await findProduct(params)
  if (!product) return {}
  return {
    title: product.seoTitle,
    description: product.description,
    alternates: { canonical: `/${product.slug}` },
    // O openGraph da página substitui o do layout, por isso repete o básico.
    openGraph: {
      type: 'website',
      locale: 'pt_BR',
      siteName: 'Guilherme Mitter',
      title: `${product.name}: ${product.seoTitle}`,
      description: product.description,
      images: ['/og.png'],
    },
  }
}

/** Uma tela do sistema. O aviso de dados fictícios (`note`) fica embaixo; no celular entra o recorte, se houver. */
function Screen({ shot, note, first }: { shot: Shot; note?: string; first?: boolean }) {
  const { phone, ...full } = shot
  return (
    <figure className="prod-shot">
      <Image className={phone && 'wide'} {...full} alt={full.alt} sizes="(min-width: 861px) 540px, 100vw" priority={first} />
      {phone && <Image className="tall" {...phone} alt={full.alt} sizes="100vw" />}
      {note && <figcaption>{note}</figcaption>}
    </figure>
  )
}

/** Página de venda de um produto (ex.: /escala-5x2-para-lojas). Os textos ficam em src/lib/products.ts. */
export default async function ProductPage({ params }: Props) {
  const product = await findProduct(params)
  if (!product) notFound() // qualquer outro endereço de um nível só cai aqui

  const payload = await getPayload({ config })
  const profile = await payload.findGlobal({ slug: 'profile', depth: 0 })
  const whatsapp = whatsappUrl(profile.links?.whatsapp, productMessage(profile.name, product.name))

  const business = product.business ?? 'empresa'

  const cta = (
    <Button asChild size="lg" variant={whatsapp ? 'whatsapp' : 'default'} className="prod-btn">
      <a href={whatsapp ?? '#contato'} {...(whatsapp && { target: '_blank', rel: 'noopener noreferrer' })}>
        {whatsapp && <WhatsAppIcon />}
        Quero conhecer o {product.name}
      </a>
    </Button>
  )

  return (
    <div className="prod-page">
      <section className="prod-hero" data-onde="produto-topo">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG fixo, sem otimização */}
          <img className="prod-logo" src={product.logo.src} alt={product.name} width={product.logo.width} height={220} />
          <h1>{product.h1}</h1>
          <p>{product.lead}</p>
          {cta}
          <small>{whatsapp && 'Abre o WhatsApp. '}Demonstração online e grátis, de 30 minutos.</small>
        </div>
        {product.video && <ProductVideo {...product.video} />}
        {product.hero && <Screen shot={product.hero} note={product.shotNote} first />}
      </section>

      <section className="prod-body band band-white" aria-labelledby="problema-titulo">
        <h2 id="problema-titulo">{product.problem.title}</h2>
        <div className="prod-compare">
          <div>
            <h3>Hoje, à mão</h3>
            <Sketch kind={product.problem.sketch.kind} rows={product.problem.sketch.before} />
            <ul>{product.problem.before.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
          <div>
            <h3>Com o {product.name}</h3>
            <Sketch kind={product.problem.sketch.kind} rows={product.problem.sketch.after} />
            <ul>{product.problem.after.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="prod-body band band-light" aria-labelledby="telas-titulo" data-onde="produto-telas">
        <h2 id="telas-titulo">Veja o <span className="prod-name">{product.name}</span> trabalhando</h2>
        <p className="prod-note">{product.shotNote}.</p>
        {product.scenes.map((scene) => (
          <div key={scene.title} className="prod-scene">
            <div>
              {scene.when && <p className="prod-when">{scene.when}</p>}
              <h3>{scene.title}</h3>
              <p>{scene.text}</p>
            </div>
            <Screen shot={scene.shot} />
          </div>
        ))}
        <div className="prod-cta">{cta}</div>
      </section>

      {(product.proof || product.testimonials.length > 0) && (
        <section className="prod-voices band band-blue" aria-label="Resultado e relatos">
          {product.proof && <p className="prod-proof">{product.proof}</p>}
          {product.testimonials.length > 0 && (
            <ul>
              {product.testimonials.map((t) => (
                <li key={t.quote}>
                  <figure>
                    <blockquote>“{t.quote}”</blockquote>
                    <figcaption>
                      <b>{t.name}</b>
                      {t.role && <span>{t.role}</span>}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <section className="prod-body band band-white" aria-labelledby="faz-titulo">
        <h2 id="faz-titulo">O que mais ele faz</h2>
        <dl>
          {product.features.map((feature) => (
            <div key={feature.title}>
              <dt>{feature.title}</dt>
              <dd>{feature.text}</dd>
            </div>
          ))}
        </dl>
        <h2>{product.limit.title}</h2>
        <p className="prod-text">{product.limit.text}</p>
      </section>

      <Process
        intro={`Você vê o ${product.name} funcionando antes de comprar.`}
        steps={[
          { title: `Conte sobre a sua ${business}`, description: product.tell },
          {
            title: 'Veja funcionando',
            description: 'Eu mostro o sistema em uma conversa online de 30 minutos, grátis, e digo se ele serve para você.',
          },
          {
            title: 'Compre com preço fechado',
            description: 'Você recebe o valor antes de decidir. Metade é paga no início e metade quando estiver funcionando.',
          },
          { title: 'Comece a usar', description: `Eu configuro com os dados da sua ${business} e treino quem vai usar.` },
        ]}
      >
        <div className="prod-cta">{cta}</div>
      </Process>
      <About origin={product.about} stats={false} />
      <Faq questions={product.faq} />
      <ContactSection whatsapp={whatsapp} phone={formatPhone(profile.links?.whatsapp)} email={profile.links?.email} product={product.name} business={business} />
      <section className="prod-body band band-white" aria-labelledby="outros-titulo">
        <h2 id="outros-titulo">Outros produtos</h2>
        <ProductLinks except={product.slug} />
        <Link className="prod-case" href={`/projetos/${product.caseSlug}`}>
          Ler a história do {product.name}
        </Link>
      </section>
    </div>
  )
}
