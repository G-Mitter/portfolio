import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'

import config from '@/payload.config'
import { ContactSection } from '@/components/ContactSection'
import { Faq } from '@/components/Faq'
import { Process } from '@/components/Process'
import { ProductDemo } from '@/components/ProductDemo'
import { ProductLinks } from '@/components/ProductLinks'
import { Button } from '@/components/ui/button'
import { PRODUCTS } from '@/lib/products'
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

/** Página de venda de um produto (ex.: /escala-5x2-para-lojas). Os textos ficam em src/lib/products.ts. */
export default async function ProductPage({ params }: Props) {
  const product = await findProduct(params)
  if (!product) notFound() // qualquer outro endereço de um nível só cai aqui

  const payload = await getPayload({ config })
  const profile = await payload.findGlobal({ slug: 'profile', depth: 0 })
  const whatsapp = whatsappUrl(profile.links?.whatsapp, productMessage(profile.name, product.name))

  return (
    <>
      <section className="prod-hero" data-onde="produto">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG fixo, sem otimização */}
          <img className="prod-logo" src={product.logo.src} alt={product.name} width={product.logo.width} height={220} />
          <h1>{product.h1}</h1>
          <p>{product.lead}</p>
          <Button asChild size="lg" variant={whatsapp ? 'whatsapp' : 'default'}>
            <a href={whatsapp ?? '#contato'} {...(whatsapp && { target: '_blank', rel: 'noopener noreferrer' })}>
              Pedir diagnóstico grátis
            </a>
          </Button>
        </div>
        <ProductDemo demo={product.demo} />
      </section>

      <section className="prod-body band band-white" aria-labelledby="problema-titulo">
        <h2 id="problema-titulo">{product.problem.title}</h2>
        <p className="prod-text">{product.problem.text}</p>
        <h2>O que o {product.name} faz</h2>
        <dl>
          {product.features.map((feature) => (
            <div key={feature.title}>
              <dt>{feature.title}</dt>
              <dd>{feature.text}</dd>
            </div>
          ))}
        </dl>
        {product.proof && <p className="prod-proof">{product.proof}</p>}
        <Link className="prod-case" href={`/projetos/${product.caseSlug}`}>
          Ver como foi feito →
        </Link>
        <h2>{product.limit.title}</h2>
        <p className="prod-text">{product.limit.text}</p>
      </section>

      <Process />
      <Faq questions={product.faq} />
      <section className="prod-body band band-white" aria-labelledby="outros-titulo">
        <h2 id="outros-titulo">Outros produtos</h2>
        <ProductLinks except={product.slug} />
      </section>
      <ContactSection whatsapp={whatsapp} phone={formatPhone(profile.links?.whatsapp)} email={profile.links?.email} />
    </>
  )
}
