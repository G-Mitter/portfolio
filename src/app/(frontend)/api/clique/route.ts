import { NextResponse, type NextRequest } from 'next/server'

/**
 * Recebe o aviso de clique no WhatsApp (ver WhatsAppTracker).
 * Corpo: { path, onde }. Sempre responde 204: quem envia não precisa saber se foi aceito.
 * Só escreve uma linha no log do servidor (Vercel > Logs, busque por "clique-whatsapp"); não toca no banco.
 * ponytail: para ver o total por dia no /dashboard, falta uma tabela de cliques (migração), fica para um PR à parte.
 */
export async function POST(request: NextRequest) {
  const ok = new NextResponse(null, { status: 204 })

  const origin = request.headers.get('origin')
  if (origin && origin !== request.nextUrl.origin) return ok
  if (request.cookies.has('payload-token')) return ok

  let body: { path?: unknown; onde?: unknown } = {}
  try {
    body = JSON.parse(await request.text())
  } catch {
    return ok
  }
  // Só letras, números e poucos símbolos, e curto: o log não vira lixeira de texto livre.
  const clean = (value: unknown) => String(value ?? '').replace(/[^\w/#.\-]/g, '').slice(0, 60)
  console.info('clique-whatsapp', JSON.stringify({ path: clean(body.path), onde: clean(body.onde) }))
  return ok
}
