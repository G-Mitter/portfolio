import type { Product } from '@/lib/products'

/** Demonstração com dados fictícios: tabela (rola de lado no celular) ou conversa de WhatsApp. */
export function ProductDemo({ demo }: { demo: Product['demo'] }) {
  return (
    <figure className="prod-demo">
      {demo.kind === 'table' ? (
        // tabIndex: quem usa teclado consegue rolar a tabela no celular.
        <div className="prod-table" tabIndex={0} role="region" aria-label={demo.caption}>
          <table>
            <thead>
              <tr>{demo.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
            </thead>
            <tbody>
              {demo.rows.map(([first, ...cells]) => (
                <tr key={first}>
                  <th scope="row">{first}</th>
                  {cells.map((cell, i) => (
                    <td key={demo.head[i + 1]}>
                      {cell === '•' ? <span role="img" aria-label="Trabalha">•</span> : demo.mark.includes(cell) ? <b>{cell}</b> : cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <ol className="prod-chat">
          {demo.messages.map((m) => (
            <li key={m.text} className={m.from}>
              <span className="sr-only">{m.from === 'cliente' ? 'Paciente: ' : 'Já Respondo: '}</span>
              {m.text}
            </li>
          ))}
        </ol>
      )}
      <figcaption>{demo.caption}</figcaption>
    </figure>
  )
}
