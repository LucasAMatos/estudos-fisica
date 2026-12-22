// Guia rápido de ABNT para os trabalhos do curso.
// Fontes: manual de normalização do Sistema de Bibliotecas da UEL e as NBR oficiais.
// As normas são atualizadas de tempos em tempos: confirme detalhes no manual da UEL.

export interface ExemploAbnt {
  tipo: string
  texto: string
  dica?: string
}

export interface SecaoAbnt {
  id: string
  norma: string
  titulo: string
  resumo: string
  itens?: string[]
  exemplos?: ExemploAbnt[]
}

export const secoesAbnt: SecaoAbnt[] = [
  {
    id: 'nbr-14724',
    norma: 'NBR 14724',
    titulo: 'Apresentação do trabalho',
    resumo: 'O básico de papel, margens, fonte e estrutura.',
    itens: [
      'Papel A4 (21 × 29,7 cm). Margens: 3 cm na esquerda e no topo; 2 cm na direita e na base.',
      'Fonte 12 (Arial ou Times New Roman) no texto; 10 em citações longas, notas, legendas e tabelas.',
      'Espaçamento 1,5 no texto; simples em citações longas, notas, referências e legendas.',
      'Estrutura: pré-textuais (capa, folha de rosto, resumo, sumário), textuais (introdução, desenvolvimento, conclusão) e pós-textuais (referências, apêndices e anexos).',
      'Paginação: a contagem começa na folha de rosto, mas o número aparece a partir da introdução.',
      'Títulos de seção alinhados à esquerda e numerados quando o modelo pedir.',
    ],
  },
  {
    id: 'nbr-10520',
    norma: 'NBR 10520',
    titulo: 'Citações',
    resumo: 'Como citar no texto sem cair em plágio.',
    itens: [
      'Citação direta curta (até 3 linhas): entre aspas duplas, no parágrafo, com autor, ano e página.',
      'Citação direta longa (mais de 3 linhas): parágrafo próprio, recuo de 4 cm, fonte 10, espaçamento simples e sem aspas.',
      'Citação indireta: parafraseie e informe autor e ano.',
      'Autor no texto: Halliday (2012, p. 25). Entre parênteses: (HALLIDAY, 2012, p. 25).',
      'Use apud só quando não tiver acesso ao original.',
      'Mesmo autor e mesmo ano: diferencie com 2020a, 2020b.',
    ],
    exemplos: [
      {
        tipo: 'Direta curta',
        texto:
          'Segundo Halliday (2012, p. 25), “a velocidade média é a razão entre o deslocamento e o intervalo de tempo”.',
        dica: 'Aspas duplas, autor no texto e página sempre presente.',
      },
      {
        tipo: 'Direta longa',
        texto:
          'Trecho com mais de três linhas: parágrafo recuado 4 cm, fonte 10, espaçamento simples e sem aspas.',
        dica: 'O recuo e o corpo menor já sinalizam a transcrição.',
      },
      {
        tipo: 'Indireta',
        texto: 'A segunda lei de Newton relaciona força resultante e aceleração (HALLIDAY, 2012).',
        dica: 'Ideia parafraseada: autor e ano bastam; a página é opcional.',
      },
      {
        tipo: 'Citação de citação',
        texto: '(SANTOS, 2018, p. 10 apud SILVA, 2020, p. 5).',
        dica: 'Só quando o original não estiver acessível; nas referências entra o documento consultado (SILVA).',
      },
    ],
  },
  {
    id: 'nbr-6023',
    norma: 'NBR 6023',
    titulo: 'Referências',
    resumo: 'O que precisa estar no fim do trabalho, em ordem alfabética e alinhado à esquerda.',
    itens: [
      'Sobrenome do primeiro autor em MAIÚSCULAS, seguido de vírgula e nome; autores separados por ponto e vírgula.',
      'Título sempre destacado (negrito, itálico ou sublinhado) — escolha um estilo e mantenha em todas.',
      'Site precisa de “Disponível em: URL” e “Acesso em: data”.',
      'Espaçamento simples, com uma linha em branco entre as referências.',
    ],
    exemplos: [
      {
        tipo: 'Livro',
        texto:
          'HALLIDAY, David; RESNICK, Robert; WALKER, Jearl. Fundamentos de física: mecânica. 9. ed. Rio de Janeiro: LTC, 2012. v. 1.',
      },
      {
        tipo: 'Artigo de periódico',
        texto:
          'SILVA, Maria; SOUZA, João. Título do artigo. Revista Brasileira de Ensino de Física, São Paulo, v. 40, n. 2, p. 2101-2110, 2018.',
        dica: 'Volume (v.), número (n.) e páginas do artigo.',
      },
      {
        tipo: 'Capítulo de livro',
        texto:
          'SANTOS, Maria. Ensino de física por investigação. In: OLIVEIRA, Ana (org.). Temas de ensino de ciências. São Paulo: Moderna, 2020. p. 45-60.',
      },
      {
        tipo: 'Site',
        texto:
          'INSTITUTO BRASILEIRO DE GEOGRAFIA E ESTATÍSTICA. Censo 2022. Rio de Janeiro, 2023. Disponível em: https://www.ibge.gov.br. Acesso em: 10 dez. 2026.',
        dica: 'A data de acesso é o dia em que você consultou o conteúdo.',
      },
      {
        tipo: 'Vídeo do YouTube',
        texto:
          'NOME DO CANAL. Título do vídeo. YouTube, 12 mar. 2024. Disponível em: [URL do vídeo]. Acesso em: 10 dez. 2026.',
      },
      {
        tipo: 'Lei',
        texto:
          'BRASIL. Lei nº 9.394, de 20 de dezembro de 1996. Estabelece as diretrizes e bases da educação nacional. Diário Oficial da União: seção 1, Brasília, DF, 23 dez. 1996.',
      },
      {
        tipo: 'Norma técnica',
        texto:
          'ASSOCIAÇÃO BRASILEIRA DE NORMAS TÉCNICAS. NBR 14724: informação e documentação – trabalhos acadêmicos – apresentação. Rio de Janeiro: ABNT, 2011.',
      },
    ],
  },
  {
    id: 'nbr-6028',
    norma: 'NBR 6028',
    titulo: 'Resumo',
    resumo: 'O cartão de visitas do trabalho: curto, em verbete único e sem enrolação.',
    itens: [
      'Em trabalhos acadêmicos costuma ter de 150 a 500 palavras.',
      'Verbo na terceira pessoa e voz ativa (“Este trabalho analisa...”).',
      'Logo abaixo: palavras-chave, separadas por ponto.',
      'Não copie a introdução: diga objetivo, método, resultado e conclusão.',
    ],
  },
  {
    id: 'nbr-15287',
    norma: 'NBR 15287',
    titulo: 'Projeto de pesquisa',
    resumo: 'Estrutura para projetos de iniciação científica, PIBIC e TCC em fase inicial.',
    itens: [
      'Elementos: capa, folha de rosto, resumo, sumário, introdução (problema e objetivo), justificativa, método, cronograma, orçamento quando houver e referências.',
      'Método: diga a coleta, a amostra, os instrumentos e como os dados serão analisados.',
      'Cronograma: tabela com atividades e meses.',
      'Mesma formatação da NBR 14724 (margens, fonte e espaçamento).',
    ],
  },
]

export const errosComuns: { erro: string; certo: string }[] = [
  {
    erro: 'Halliday, David. Fundamentos de física.',
    certo: 'HALLIDAY, David. Fundamentos de física.',
  },
  {
    erro: 'Disponível em: www.ibge.gov.br.',
    certo: 'Disponível em: https://www.ibge.gov.br. Acesso em: 10 dez. 2026.',
  },
  {
    erro: '(Halliday, 2012)',
    certo: '(HALLIDAY, 2012, p. 25) — sobrenome em maiúsculas dentro dos parênteses.',
  },
  {
    erro: 'Citação direta sem página.',
    certo: 'Toda transcrição literal traz a página: (HALLIDAY, 2012, p. 25).',
  },
  {
    erro: 'Referências na ordem em que apareceram no texto.',
    certo: 'Referências em ordem alfabética.',
  },
  {
    erro: 'Misturar negrito e itálico no título das obras.',
    certo: 'Escolher um estilo (negrito OU itálico) e manter em todas.',
  },
  {
    erro: 'Citar em rodapé quando o texto usa autor-data.',
    certo: 'Escolher um sistema (autor-data é o mais comum) e manter a coerência.',
  },
]

export const checklistAbnt: string[] = [
  'Capa, folha de rosto e sumário conferidos',
  'Resumo com palavras-chave',
  'Introdução com problema e objetivo',
  'Todas as citações têm autor, ano e (se diretas) página',
  'Toda citação tem referência correspondente — e toda referência foi citada',
  'Referências em ordem alfabética, à esquerda e com espaçamento simples',
  'Margens: 3 cm (esquerda e topo) e 2 cm (direita e base)',
  'Fonte 12 e espaçamento 1,5 no texto',
  'Figuras e tabelas numeradas, com título e fonte',
  'Paginação visível a partir da introdução',
  'Arquivo final em PDF conferido',
]

export const fontesAbnt: { titulo: string; url: string; descricao: string }[] = [
  {
    titulo: 'Apostilas para normalização · Bibliotecas UEL',
    url: 'https://sites.uel.br/bibliotecas/apostilas-para-normalizacao',
    descricao: 'Manual ABNT gratuito da Biblioteca Central, atualizado em fev. 2025.',
  },
  {
    titulo: 'Modelo Padrão UEL',
    url: 'https://sites.uel.br/bibliotecas/modelo-padrao-uel/',
    descricao: 'Pré-textuais e formatação prontos no padrão da própria UEL.',
  },
  {
    titulo: 'Catálogo ABNT',
    url: 'https://www.abntcatalogo.com.br/',
    descricao: 'As normas oficiais (pagas), para conferir a versão vigente de cada NBR.',
  },
]

export const CHAVE_CHECKLIST_ABNT = 'estudos-fisica-abnt'
