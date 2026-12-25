/** Tela do sistema em public/produtos/, sempre com dados fictícios. */
export type Shot = {
  src: string
  width: number
  height: number
  alt: string
  /** Recorte só da parte que importa, para a letra não ficar miúda no celular. */
  phone?: { src: string; width: number; height: number }
}

/** Uma linha do desenho "à mão x com o produto". `bad` marca o que deu errado. */
type SketchRow = { label: string; value: string; bad?: boolean }

export type Product = {
  /** Endereço da página: diz o que a pessoa busca no Google, não o nome do produto. */
  slug: string
  name: string
  logo: { src: string; width: number }
  /** Uma linha para a home e para os links entre as páginas. */
  short: string
  seoTitle: string
  description: string
  h1: string
  lead: string
  /** O topo tem uma tela (`hero`) ou um vídeo (`video`). */
  hero?: Shot
  /** Vídeo 4:5 do topo (public/videos/): toca sozinho e sem som. */
  video?: { src: string; poster: string; label: string }
  /** Vai embaixo de cada tela: avisa que os dados são fictícios. */
  shotNote: string
  /** O mesmo trabalho sem e com o produto. */
  problem: {
    title: string
    before: string[]
    after: string[]
    /** Desenho acima dos textos, próprio de cada produto: dias da semana, conversa ou lista. */
    sketch: { kind: 'semana' | 'conversa' | 'lista'; before: SketchRow[]; after: SketchRow[] }
  }
  /** Situações do dia a dia, cada uma com a tela que a resolve. */
  scenes: { when?: string; title: string; text: string; shot: Shot }[]
  features: { title: string; text: string }[]
  /** Um resultado medido, quando existe. Sem número medido, fica de fora. */
  proof?: string
  /**
   * O que disse quem usou. Só entra relato verdadeiro e autorizado por escrito.
   * Lista vazia: a seção não aparece. Para publicar, some um item: { quote: '...', name: 'Nome', role: 'Cargo, empresa' }.
   */
  testimonials: { quote: string; name: string; role?: string }[]
  limit: { title: string; text: string }
  /** Como o texto chama o negócio do cliente. Sem isto, "empresa". */
  business?: string
  /** Troca a frase do "Quem vai fazer" quando o produto ainda não roda na rede de lojas. */
  about?: string
  /** Primeiro passo da compra: o que a pessoa conta sobre a empresa dela no WhatsApp. */
  tell: string
  /** Página do projeto em /projetos com a história completa. */
  caseSlug: string
  faq: { q: string; a: string }[]
}

// Os produtos ficam aqui no código (como os serviços). Para somar um: um item nesta lista e o logo em public/produtos/.
export const PRODUCTS: Product[] = [
  {
    slug: 'escala-5x2-para-lojas',
    name: 'CincoDois',
    logo: { src: '/produtos/cincodois.svg', width: 505 },
    short: 'Monta a escala 5x2 de todas as lojas e confere as horas.',
    seoTitle: 'Escala 5x2 para lojas, com as 42 horas conferidas',
    description:
      'O CincoDois monta a escala 5x2 de todas as suas lojas, confere as 42 horas, respeita feriados e férias e envia para cada loja. Demonstração grátis.',
    h1: 'Monte a escala 5x2 das suas lojas sem planilha',
    lead: 'O CincoDois monta o mês de todas as lojas com um clique, confere as 42 horas e manda a escala de cada loja por e-mail.',
    video: {
      src: '/videos/cincodois.mp4',
      poster: '/videos/cincodois-poster.jpg',
      label: 'Vídeo do CincoDois: um clique monta a escala do mês, o sistema avisa quando a loja fica sem líder, confere as 42 horas e envia a escala para cada loja',
    },
    shotNote: 'Tela do sistema, com lojas e pessoas inventadas',
    problem: {
      title: 'Você fecha a escala de uma loja e falta gente na outra',
      before: [
        'Chegou um feriado ou alguém saiu de férias? Refaz a planilha.',
        'Alguém soma as horas de cada pessoa à mão.',
        'O erro só aparece quando a loja abre e falta gente.',
      ],
      after: [
        'Férias e feriados já entram na conta.',
        'O sistema soma as horas de cada semana.',
        'O aviso aparece antes de a escala sair.',
      ],
      sketch: {
        kind: 'semana',
        before: [
          { label: 'seg', value: '5' },
          { label: 'ter', value: '5' },
          { label: 'qua', value: '4' },
          { label: 'qui', value: '5' },
          { label: 'sex', value: '5' },
          { label: 'sáb', value: '1', bad: true },
        ],
        after: [
          { label: 'seg', value: '4' },
          { label: 'ter', value: '4' },
          { label: 'qua', value: '4' },
          { label: 'qui', value: '4' },
          { label: 'sex', value: '4' },
          { label: 'sáb', value: '5' },
        ],
      },
    },
    scenes: [
      {
        title: 'Dois gerentes de folga no mesmo dia? Ele avisa',
        text: 'Alguém trocou uma folga na mão. O sistema mostra o dia e quem ficou de folga junto, antes de a loja receber a escala.',
        shot: { src: '/produtos/cincodois-aviso.webp', width: 1120, height: 1174, alt: 'Aviso do sistema: Hugo e Iara, gerente e subgerente, folgam no mesmo dia', phone: { src: '/produtos/cincodois-aviso-cel.webp', width: 1120, height: 582 } },
      },
      {
        title: 'As 42 horas conferidas, semana por semana',
        text: 'Você abre o nome da pessoa e vê quanto ela trabalha em cada dia e em cada semana.',
        shot: { src: '/produtos/cincodois-horas.webp', width: 1120, height: 844, alt: 'Horas de uma funcionária: quatro semanas de 42 horas, todas marcadas como certas' },
      },
      {
        title: 'Cada loja recebe a escala dela',
        text: 'Você marca as lojas e confere a lista. Cada uma recebe o PDF e o Excel no e-mail dela.',
        shot: { src: '/produtos/cincodois-envio.webp', width: 1120, height: 1160, alt: 'Lista de lojas marcadas para receber a escala por e-mail' },
      },
    ],
    features: [
      { title: 'As regras da sua empresa', text: 'As folgas seguem a preferência da loja. Líderes não folgam juntos, e você escolhe quais outros cargos também não.' },
      { title: 'Rodízio de domingo', text: 'Ninguém trabalha domingos seguidos demais. O mês anterior também entra na conta.' },
      { title: 'Feriado e férias', text: 'Você marca se a loja abre e quem está fora. A escala já sai com isso.' },
      { title: 'Mudou depois? Ele avisa', text: 'O sistema mostra quais lojas precisam receber a escala de novo.' },
    ],
    proof: 'Hoje ele monta a escala de uma rede inteira de lojas com um clique.',
    testimonials: [],
    limit: {
      title: 'Quando você não precisa dele',
      text: 'Se você tem uma loja só e uma equipe pequena, um planejador grátis da internet pode resolver. O CincoDois ajuda quem tem várias lojas ou muita gente para encaixar. Ele também não substitui o seu contador, que confere a escala com o acordo do sindicato.',
    },
    tell: 'Me chame no WhatsApp e diga quantas lojas e quantas pessoas você tem.',
    caseSlug: 'escala-5x2',
    faq: [
      { q: 'As duas folgas precisam cair no sábado e no domingo?', a: 'Não. A nova regra (Emenda Constitucional 141) pede dois dias de descanso por semana, um deles de preferência no domingo. O acordo do sindicato pode ter outras regras. Confirme com o seu contador.' },
      { q: 'Como fica a loja que abre todos os dias?', a: 'As pessoas folgam em dias diferentes. O sistema distribui as folgas na semana e faz o rodízio dos domingos.' },
      { q: 'E se alguém faltar ou sair de férias?', a: 'Você registra a ausência e gera a escala de novo. O sistema marca quais lojas precisam receber a versão nova.' },
      { q: 'O que muda quando o limite cair para 40 horas?', a: 'O limite cai de 42 para 40 horas em dezembro de 2027, um ano depois da primeira mudança. A conta da escala vai precisar mudar junto. Nós combinamos esse ajuste.' },
      { q: 'Quanto custa?', a: 'Depende de quantas lojas você tem e das suas regras. Depois da demonstração grátis você recebe um preço fechado. Metade é paga no início e metade quando estiver funcionando.' },
    ],
  },
  {
    slug: 'atendente-whatsapp-clinicas',
    business: 'clínica',
    name: 'Já Respondo',
    logo: { src: '/produtos/ja-respondo.svg', width: 685 },
    short: 'Responde o paciente no WhatsApp e marca a consulta na agenda.',
    seoTitle: 'Atendente de WhatsApp para clínicas, com agenda',
    description:
      'O Já Respondo atende o paciente no WhatsApp, mostra os horários livres e marca a consulta na agenda, até com a recepção fechada. Peça uma demonstração.',
    h1: 'Sua clínica marca consulta pelo WhatsApp mesmo fechada',
    lead: 'O paciente chama à noite, escolhe um horário livre e a consulta entra na agenda. De manhã, a recepção já encontra tudo marcado.',
    video: {
      src: '/videos/ja-respondo.mp4',
      poster: '/videos/ja-respondo-poster.jpg',
      label: 'Vídeo do Já Respondo: um paciente chama às 21h47, escolhe um horário livre e a consulta entra na agenda, com lembrete na véspera e a recepção chamada quando é urgente',
    },
    shotNote: 'Exemplo, com clínica e pacientes inventados',
    problem: {
      title: 'Quem chama à noite não espera até amanhã',
      before: [
        'A mensagem chega com a clínica fechada e fica sem resposta.',
        'O paciente procura outra clínica.',
        'De dia, a recepção larga o balcão para abrir a agenda.',
      ],
      after: [
        'O paciente recebe os horários livres na hora.',
        'Ele responde com um número e a consulta fica marcada.',
        'A recepção cuida de quem está na frente dela.',
      ],
      sketch: {
        kind: 'conversa',
        before: [
          { label: 'Paciente, 21h47', value: 'Oi! Tem horário amanhã?' },
          { label: 'Clínica', value: 'Sem resposta', bad: true },
        ],
        after: [
          { label: 'Paciente, 21h47', value: 'Oi! Tem horário amanhã?' },
          { label: 'Clínica, 21h47', value: 'Tenho sim: 9h ou 14h. Qual você prefere?' },
        ],
      },
    },
    scenes: [
      {
        when: 'Na manhã seguinte',
        title: 'A consulta já está na agenda',
        text: 'A recepção abre o dia e vê o que foi marcado à noite. Cada consulta já ocupa o tempo certo.',
        shot: { src: '/produtos/ja-respondo-dia.webp', width: 1120, height: 1152, alt: 'Agenda de terça com a limpeza de Marina às 14h, marcada pelo WhatsApp' },
      },
      {
        when: 'Na véspera',
        title: 'O paciente confirma com um número',
        text: 'Ele recebe o lembrete e responde 1 para confirmar ou 2 para remarcar. A agenda muda junto.',
        shot: { src: '/produtos/ja-respondo-lembrete.webp', width: 1120, height: 1000, alt: 'Lembrete da consulta no WhatsApp e a paciente respondendo 1 para confirmar' },
      },
      {
        when: 'Quando é urgente',
        title: 'Uma pessoa da sua equipe assume',
        text: 'Dor forte, reclamação ou pedido para falar com alguém: a conversa vai para a recepção.',
        shot: { src: '/produtos/ja-respondo-equipe.webp', width: 1120, height: 1000, alt: 'Paciente relata dor e uma pessoa da recepção assume a conversa' },
      },
    ],
    features: [
      { title: 'Tira as dúvidas comuns', text: 'Endereço, formas de pagamento e serviços.' },
      { title: 'Mostra só horário livre', text: 'Ele conta o almoço, o fim do expediente e a duração de cada serviço.' },
      { title: 'Remarca e cancela', text: 'O paciente pede pelo WhatsApp e a agenda é atualizada.' },
      { title: 'Resumo do dia', text: 'A equipe vê as consultas de hoje, quem confirmou e quem pediu ajuda.' },
    ],
    testimonials: [],
    limit: {
      title: 'O que ele não faz',
      text: 'Ele não dá orientação de saúde nem opina sobre tratamento. Essas perguntas vão para a sua equipe. Ele também não inventa horário. A inteligência artificial só conversa. Os horários vêm direto da agenda.',
    },
    about: 'O Já Respondo é novo. Hoje ele roda em uma demonstração, e você testa antes de decidir. Se comprar, eu ligo o sistema ao WhatsApp da sua clínica e testo com você.',
    tell: 'Me chame no WhatsApp e diga quais serviços a clínica faz e qual agenda ela usa.',
    caseSlug: 'agendamento-pelo-whatsapp',
    faq: [
      { q: 'Funciona com a agenda que a clínica já usa?', a: 'A demonstração funciona com o Google Agenda. Se a sua clínica usa outro sistema, eu vejo se dá para ligar os dois. Você fica sabendo antes de comprar.' },
      { q: 'O que acontece quando ele não sabe responder?', a: 'A conversa passa para a sua equipe, que continua dali.' },
      { q: 'Quais dados do paciente ficam guardados?', a: 'Só o que precisa para marcar a consulta: nome, telefone, serviço e horário. Na nossa conversa, combinamos onde isso fica guardado e quem pode ver.' },
      { q: 'O WhatsApp cobra alguma coisa?', a: 'A Meta, dona do WhatsApp, cobra por mensagem quando um sistema responde. Quando é o paciente que chama, 1.000 respostas por mês são grátis em cada número. O lembrete é cobrado à parte. Eu mostro essa conta antes de você decidir.' },
      { q: 'Quanto custa?', a: 'Depende da agenda e do que ele vai responder. Depois da demonstração grátis você recebe um preço fechado. Metade é paga no início e metade quando estiver funcionando.' },
    ],
  },
  {
    slug: 'conciliacao-cartao-pix-banco',
    name: 'Tira-Teima',
    logo: { src: '/produtos/tira-teima.svg', width: 520 },
    short: 'Compara vendas, cartão, Pix e banco e mostra o que não bateu.',
    seoTitle: 'Conciliação de cartão, Pix e banco para lojas',
    description:
      'O Tira-Teima compara as vendas com a maquininha, o Pix e o extrato do banco e mostra qual venda não caiu na conta. Peça uma demonstração grátis.',
    h1: 'Descubra qual venda não caiu na conta',
    lead: 'O Tira-Teima compara o que a loja vendeu no cartão e no Pix com o que entrou no banco. Depois, mostra o dia e o valor que não bateram.',
    video: {
      src: '/videos/tira-teima.mp4',
      poster: '/videos/tira-teima-poster.jpg',
      label: 'Vídeo do Tira-Teima: compara as vendas no cartão e no Pix com o extrato do banco, desconta a taxa da maquininha, mostra a loja, o dia e o valor que faltou e já escreve a cobrança',
    },
    shotNote: 'Tela do sistema, com lojas e valores inventados',
    problem: {
      title: 'O sistema diz um valor, a maquininha diz outro',
      before: [
        'O banco mostra um terceiro valor, já com a taxa descontada.',
        'Alguém confere venda por venda, por horas.',
        'A diferença pequena passa sem ninguém ver.',
      ],
      after: [
        'O sistema desconta a taxa antes de comparar.',
        'O sistema confere todas as vendas do mês.',
        'Cada diferença aparece com loja, dia e valor.',
      ],
      sketch: {
        kind: 'lista',
        before: [
          { label: 'Sistema de vendas', value: 'R$ 1.600,00' },
          { label: 'Maquininha', value: 'R$ 1.543,89' },
          { label: 'Banco', value: 'R$ 1.459,59', bad: true },
        ],
        after: [
          { label: 'Taxa da maquininha', value: 'R$ 56,11, certo' },
          { label: 'Loja Norte, dia 5', value: 'faltam R$ 84,30' },
        ],
      },
    },
    scenes: [
      {
        title: 'O depósito que não chegou aparece na hora',
        text: 'A empresa da maquininha diz que pagou, mas o dinheiro não entrou no banco. Você vê a loja, o dia e o valor.',
        shot: { src: '/produtos/tira-teima-extrato.webp', width: 1120, height: 762, alt: 'Dois depósitos informados pela operadora e não encontrados no extrato do banco' },
      },
      {
        title: 'A cobrança já sai escrita',
        text: 'Caiu menos do que devia? O sistema escreve a mensagem com o valor certo e o valor que caiu. Você só copia e manda.',
        shot: { src: '/produtos/tira-teima-mensagem.webp', width: 1120, height: 1328, alt: 'Mensagem pronta para a operadora, com valor esperado e valor recebido, e botão de copiar' },
      },
    ],
    features: [
      { title: 'Cartão, venda por venda', text: 'Mostra a venda que está no caixa e falta na maquininha, e a que foi lançada errada.' },
      { title: 'Pix', text: 'Encontra cada Pix pelo valor e pelo horário.' },
      { title: 'Uma pessoa para cada diferença', text: 'Você marca quem vai resolver e o que já foi resolvido.' },
      { title: 'Planilha para baixar', text: 'O mês inteiro em Excel, com uma aba para cada tipo de diferença.' },
    ],
    proof: 'Ele faz cinco conferências de uma vez: cartão, Pix, contas a receber, depósitos e extrato.',
    testimonials: [],
    limit: {
      title: 'O que continua com você',
      text: 'O Tira-Teima mostra onde está a diferença. Quem fala com a empresa da maquininha ou com o banco para resolver é você.',
    },
    tell: 'Me chame no WhatsApp e diga qual é a sua maquininha, o seu banco e o seu sistema de vendas.',
    caseSlug: 'conciliador',
    faq: [
      { q: 'Por que a venda no cartão não bate com o extrato?', a: 'A empresa da maquininha desconta a taxa, junta várias vendas em um depósito e paga em outro dia. Se uma venda some no meio, é difícil ver só pelo extrato.' },
      { q: 'Quais arquivos eu preciso mandar?', a: 'Os relatórios que você já consegue baixar: vendas do sistema, vendas da maquininha, Pix recebidos e extrato do banco. Na nossa conversa, vemos quais você tem.' },
      { q: 'Funciona com a minha maquininha e o meu sistema?', a: 'Hoje o Tira-Teima lê os relatórios de uma só marca de maquininha. Se a sua for outra, eu preciso adaptar. O mesmo vale para o seu sistema de vendas. Eu olho os seus arquivos e digo se dá para usar, antes de você comprar.' },
      { q: 'Preciso passar a senha do banco?', a: 'Não. O Tira-Teima trabalha com os arquivos que você baixa.' },
      { q: 'Quanto custa?', a: 'Depende de quantos relatórios entram na conferência. Depois da demonstração grátis você recebe um preço fechado. Metade é paga no início e metade quando estiver funcionando.' },
    ],
  },
  {
    slug: 'arquivos-para-contabilidade',
    name: 'Spedito',
    logo: { src: '/produtos/spedito.svg', width: 640 },
    short: 'Baixa do sistema os arquivos que a contabilidade pede todo mês.',
    seoTitle: 'Arquivos para a contabilidade baixados sozinhos',
    description:
      'O Spedito baixa do seu sistema as notas (XML), o ICMS, o SPED e os relatórios de todas as lojas e guarda tudo com o nome certo. Demonstração grátis.',
    h1: 'Os arquivos da contabilidade baixados sozinhos, loja por loja',
    lead: 'O Spedito entra no sistema que você já usa e baixa as notas, os arquivos de imposto (ICMS e SPED) e os relatórios de cada loja. Tudo vai para a pasta certa.',
    video: {
      src: '/videos/spedito.mp4',
      poster: '/videos/spedito-poster.jpg',
      label: 'Vídeo do Spedito: um robô baixa as notas, os impostos e os relatórios de cada loja, salva com o nome certo e mostra o que falta conferir',
    },
    shotNote: 'Tela do sistema, com lojas inventadas',
    problem: {
      title: 'Todo mês, alguém para dois dias só para baixar arquivo',
      before: [
        'A pessoa abre o sistema, escolhe a loja, espera e salva.',
        'Depois repete tudo na loja seguinte.',
        'Se faltar um arquivo, a contabilidade avisa perto do prazo.',
      ],
      after: [
        'Você escolhe o mês, os arquivos e as lojas.',
        'O robô passa por todas as lojas.',
        'A tela mostra o que saiu e o que falta conferir.',
      ],
      sketch: {
        kind: 'lista',
        before: [
          { label: 'Loja 1', value: 'baixando' },
          { label: 'Loja 2', value: 'falta fazer', bad: true },
          { label: 'Loja 3', value: 'falta fazer', bad: true },
        ],
        after: [
          { label: 'Loja 1', value: 'pronto' },
          { label: 'Loja 2', value: 'pronto' },
          { label: 'Loja 3', value: 'pronto' },
        ],
      },
    },
    scenes: [
      {
        title: 'Você faz o pedido em três cliques',
        text: 'Escolha o mês, os arquivos e as lojas. O robô faz o resto no sistema que a empresa já tem.',
        shot: { src: '/produtos/spedito-pedido.webp', width: 1320, height: 1030, alt: 'Tela de pedido: mês, arquivos e lojas, com o botão Enviar para o robô' },
      },
      {
        title: 'O sistema travou? Ele abre de novo e continua',
        text: 'Você acompanha cada passo pela tela. O robô segue de onde parou.',
        shot: { src: '/produtos/spedito-rodando.webp', width: 1160, height: 911, alt: 'Andamento do robô: o sistema travou, ele fechou, abriu de novo e terminou o arquivo', phone: { src: '/produtos/spedito-rodando-cel.webp', width: 1160, height: 490 } },
      },
    ],
    features: [
      { title: 'Nome certo, pasta certa', text: 'Cada arquivo é guardado com a loja no nome.' },
      { title: 'Loja sem movimento', text: 'Aparece separada, para ninguém procurar um arquivo que não existe.' },
      { title: 'Erro no sistema', text: 'O robô anota a loja e o arquivo, e continua com os outros.' },
      { title: 'Só o que faltou', text: 'Dá para pedir de novo só as lojas que precisam.' },
    ],
    proof: 'Na primeira vez que fez o trabalho completo, em dezembro de 2026, foram mais de 250 arquivos em menos de 5 horas. À mão, eram 2 dias por mês.',
    // Elogios reais, liberados para uso sem o nome (24/12/2026).
    testimonials: [
      { quote: 'Esse app é sucesso demais.', name: 'Usuária do Spedito' },
      { quote: 'Ficou muito bom de verdade. Que ótimo, vai ajudar demais esse robô.', name: 'Usuária do Spedito' },
    ],
    limit: {
      title: 'O que continua com a contabilidade',
      text: 'O Spedito busca e organiza os arquivos. Ele não calcula imposto, não corrige nota e não entrega declaração. Isso segue com o seu contador.',
    },
    tell: 'Me chame no WhatsApp e diga qual sistema você usa e quais arquivos a contabilidade pede.',
    caseSlug: 'robo-dos-arquivos-da-contabilidade',
    faq: [
      { q: 'Preciso trocar de sistema?', a: 'Não. O robô usa o sistema que a sua empresa já tem. Na nossa conversa, eu vejo as telas e digo se o robô consegue trabalhar nele.' },
      { q: 'Quais arquivos ele baixa?', a: 'Hoje ele baixa as notas em XML, o ICMS, o SPED e os relatórios do mês. Eu ajusto a lista ao que a sua contabilidade pede.' },
      { q: 'E se um arquivo sair com erro?', a: 'O robô anota a loja e o arquivo, e continua com os outros. No fim, você vê a lista do que precisa conferir.' },
      { q: 'Onde os arquivos ficam?', a: 'Nos computadores da sua empresa ou em um servidor só dela, que é um computador ligado o tempo todo.' },
      { q: 'Quanto custa?', a: 'Depende do sistema e da quantidade de arquivos. Depois da demonstração grátis você recebe um preço fechado. Metade é paga no início e metade quando estiver funcionando.' },
    ],
  },
]
