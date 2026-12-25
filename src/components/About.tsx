import Image from 'next/image'

/**
 * "Quem vai fazer o seu projeto": foto, poucas frases e números medidos.
 * As páginas de produto escondem os números (`stats`): eles falam de outros produtos.
 * Fica perto do formulário porque é onde o visitante decide se confia em quem vai atender.
 */
export function About({ origin = 'É de lá que vêm os sistemas que você viu acima.', stats = true }: { origin?: string; stats?: boolean }) {
  return (
    <section className="about band band-white" aria-labelledby="quem-titulo">
      <Image
        className="about-photo"
        src="/guilherme-recorte.png"
        alt="Guilherme Mitter sorrindo"
        width={1086}
        height={1448}
        sizes="(min-width: 760px) 280px, 60vw"
      />
      <div className="about-text">
        <h2 id="quem-titulo">Quem vai fazer o seu projeto</h2>
        <p>
          Sou o Guilherme, de Belo Horizonte. Cuido da tecnologia de uma rede de 23 lojas. {origin} Você fala direto comigo, do começo ao fim.
        </p>
        {stats && <dl className="about-stats">
          <div><dt>1 manhã por dia</dt><dd>economizada com um robô</dd></div>
          <div><dt>23 lojas</dt><dd>da rede onde trabalho usando os sistemas</dd></div>
          <div><dt>5 conferências</dt><dd>feitas de uma vez pelo Tira-Teima</dd></div>
        </dl>}
      </div>
    </section>
  )
}
