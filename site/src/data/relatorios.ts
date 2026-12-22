// Modelos de relatório de laboratório e guia de escrita.
// Os modelos são textos próprios, para copiar/baixar. Nada de conteúdo de terceiros.

export interface SecaoModelo {
  titulo: string
  oQueEscrever: string
  evitar: string
}

export const secoesRelatorio: SecaoModelo[] = [
  {
    titulo: 'Título e identificação',
    oQueEscrever:
      'Curto e específico: o que foi medido e com qual método. Inclua disciplina, autores, turma e data.',
    evitar: '“Relatório de laboratório” genérico, sem dizer qual experimento.',
  },
  {
    titulo: 'Objetivo',
    oQueEscrever: '1 a 3 frases: o que você queria determinar ou testar e por quê.',
    evitar: 'Introdução teórica disfarçada de objetivo.',
  },
  {
    titulo: 'Introdução teórica',
    oQueEscrever:
      'As leis e fórmulas que o experimento usa, com cada grandeza definida e a montagem explicada em texto.',
    evitar: 'Copiar um capítulo inteiro do livro; equação sem dizer o que cada símbolo é.',
  },
  {
    titulo: 'Materiais e métodos',
    oQueEscrever:
      'Equipamentos (modelo/faixa e incerteza quando importa) e o passo a passo suficiente para alguém repetir a coleta.',
    evitar: '“Receita” sem critério de coleta; esconder ajustes ou medidas descartadas.',
  },
  {
    titulo: 'Resultados',
    oQueEscrever:
      'Dados em tabela com incerteza e unidade; gráficos com eixos nomeados, ajuste e coeficiente de determinação. O texto só aponta o que os dados mostram.',
    evitar: 'Tabela sem incerteza, gráfico sem unidade e esconder medidas ruins.',
  },
  {
    titulo: 'Discussão',
    oQueEscrever:
      'Compare com o valor esperado (discrepância relativa) e liste as fontes de erro, dizendo quais eram sistemáticas e quais eram aleatórias.',
    evitar: '“O erro foi humano” sem justificativa; repetir os resultados sem interpretar.',
  },
  {
    titulo: 'Conclusão',
    oQueEscrever:
      'Responda ao objetivo com número + incerteza e diga se o resultado confirmou, refutou ou ficou inconclusivo.',
    evitar: 'Introduzir resultado novo ou repetir a discussão inteira.',
  },
  {
    titulo: 'Referências',
    oQueEscrever:
      'Em ABNT, incluindo o roteiro do laboratório, os livros citados e os manuais dos equipamentos.',
    evitar: 'Wikipedia como referência principal; link solto sem título nem acesso.',
  },
]

export type ModeloId = 'markdown' | 'latex' | 'bibtex'

export interface Modelo {
  id: ModeloId
  nome: string
  arquivo: string
  descricao: string
  conteudo: string
}

const modeloMarkdown = String.raw`# [Título do experimento]

**Disciplina:** Laboratório de Física I · 2FIS118
**Autores:** [Nome], [Nome]
**Data:** [dd/mm/aaaa]
**Turma / professor(a):** [...]

## Objetivo

[1 a 3 frases: o que você queria determinar e por quê.]

## Introdução teórica

[As leis e fórmulas usadas, com cada grandeza definida.]
Exemplo: para pequenas amplitudes, o período do pêndulo simples é
$T = 2\pi\sqrt{L/g}$, logo $g = 4\pi^2 L / T^2$.

## Materiais e métodos

| Material | Modelo / faixa | Incerteza |
| --- | --- | --- |
| [Régua] | [30 cm] | [0,5 mm] |
| [Cronômetro] | [digital] | [0,01 s] |

1. [Passo a passo da montagem.]
2. [Como os dados foram coletados: quantas medidas, critérios, ajustes.]

## Resultados

| Medida | Valor | Unidade |
| --- | --- | --- |
| [L] | [0,500] | m |
| [T] | [1,42] | s |

![Gráfico de T² em função de L](figuras/grafico-t2-x-l.png)

*Figura 1: [o que o gráfico mostra, com eixos e ajuste].*

## Discussão

[Compare com o valor esperado, calcule a discrepância relativa e liste as
fontes de erro: sistemáticas e aleatórias.]

## Conclusão

[Responda ao objetivo com número + incerteza e diga se confirmou, refutou ou
ficou inconclusivo.]

## Referências

- HALLIDAY, David; RESNICK, Robert; WALKER, Jearl. *Fundamentos de física*: mecânica. 9. ed. Rio de Janeiro: LTC, 2012. v. 1.
- VUOLO, José Henrique. *Fundamentos da teoria de erros*. 2. ed. São Paulo: Edgard Blücher, 2000.
`

const modeloLatex = String.raw`% =====================================================================
% Modelo de relatório de laboratório -- estudos-física (UEL)
% Compila com pdflatex no Overleaf ou em TeX Live instalado.
% Antes de entregar: troque os [colchetes] e apague os comentários.
% =====================================================================
\documentclass[12pt,a4paper]{article}

% --- Codificação, língua e fonte ---
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage[brazil]{babel}
\usepackage{lmodern}

% --- Matemática e unidades ---
\usepackage{amsmath,amssymb}
\usepackage{siunitx}
\sisetup{output-decimal-marker={,}}

% --- Figuras e tabelas ---
\usepackage{graphicx}
\usepackage{booktabs}

% --- Margens ABNT: 3 cm (esquerda/topo) e 2 cm (direita/base) ---
\usepackage[left=3cm,top=3cm,right=2cm,bottom=2cm]{geometry}

% --- Links no PDF ---
\usepackage{hyperref}

\title{Determinação da aceleração da gravidade com um pêndulo simples}
\author{Seu Nome \and Nome do Colega}
\date{Laboratório de Física I -- 2FIS118 \\ 00 de mês de 0000}

\begin{document}
\maketitle

% Resumo: 3 a 5 linhas com o resultado principal.
\begin{abstract}
Medimos a aceleração da gravidade com um pêndulo simples e obtivemos
$g = \SI{9.8 \pm 0.2}{\metre\per\second\squared}$, compatível com o valor
esperado dentro da incerteza.
\end{abstract}

\section{Objetivo}
% 1 a 3 frases: o que você queria determinar e por quê.
Medir a aceleração da gravidade local $g$ usando um pêndulo simples e
comparar o resultado com o valor de referência.

\section{Introdução teórica}
% As leis e fórmulas usadas, com cada grandeza definida.
Para pequenas amplitudes, o período do pêndulo simples é
\begin{equation}
  T = 2\pi\sqrt{\frac{L}{g}}
  \quad\Longrightarrow\quad
  g = \frac{4\pi^2 L}{T^2}.
  \label{eq:periodo}
\end{equation}

\section{Materiais e métodos}
% Equipamentos com faixa/incerteza e o passo a passo da coleta.
\begin{itemize}
  \item Régua graduada, resolução \si{\milli\metre}, incerteza \SI{0.5}{\milli\metre}.
  \item Cronômetro digital, resolução \si{0.01}{\second}.
  \item Massa pendular e fio de comprimento variável.
\end{itemize}
Medimos o tempo de 10 oscilações para reduzir o erro de reação manual e
repetimos cada configuração $n = 5$ vezes. A partir da Eq.~\eqref{eq:periodo},
calculamos $g$ para cada par $(L, T)$.

\section{Resultados}
% Tabela com unidade e incerteza; gráfico com eixos nomeados.
\begin{table}[htbp]
  \centering
  \caption{Período médio para cada comprimento.}
  \label{tab:dados}
  \begin{tabular}{S[table-format=1.3] S[table-format=1.3] S[table-format=1.2]}
    \toprule
    {$L$ (\si{\metre})} & {$T$ (\si{\second})} & {$\sigma_T$ (\si{\second})} \\
    \midrule
    0.500 & 1.420 & 0.012 \\
    0.750 & 1.738 & 0.010 \\
    1.000 & 2.006 & 0.008 \\
    \bottomrule
  \end{tabular}
\end{table}

\begin{figure}[htbp]
  \centering
  % Coloque o gráfico em figuras/grafico-t2-x-l.pdf. O bloco condicional
  % mantém o documento compilando enquanto a figura não existe.
  \IfFileExists{figuras/grafico-t2-x-l.pdf}{%
    \includegraphics[width=0.7\linewidth]{figuras/grafico-t2-x-l.pdf}%
  }{%
    \fbox{\parbox[c][5cm][c]{0.7\linewidth}{\centering
      Coloque aqui o gráfico: figuras/grafico-t2-x-l.pdf}}%
  }
  \caption{$T^2$ em função de $L$: a inclinação é $4\pi^2/g$.}
  \label{fig:t2}
\end{figure}

\section{Discussão}
% Compare com o valor esperado, calcule a discrepância relativa e
% diga quais erros eram sistemáticos ou aleatórios.
O valor obtido foi \SI{9.8 \pm 0.2}{\metre\per\second\squared}, a
\SI{0.1}{\percent} do valor de referência \SI{9.81}{\metre\per\second\squared}.
A maior fonte de incerteza foi a medida do comprimento do fio.

\section{Conclusão}
% Responda ao objetivo com número + incerteza.
Dentro da incerteza, o resultado é compatível com o valor esperado de $g$.

\begin{thebibliography}{9}
  \bibitem{halliday} HALLIDAY, David; RESNICK, Robert; WALKER, Jearl.
    \emph{Fundamentos de física}: mecânica. 9. ed. Rio de Janeiro: LTC,
    2012. v. 1.
  \bibitem{vuolo} VUOLO, José Henrique. \emph{Fundamentos da teoria de erros}.
    2. ed. São Paulo: Edgard Blücher, 2000.
\end{thebibliography}

\end{document}
`

const modeloBibtex = String.raw`% referencias.bib -- opcional, para quem usa BibTeX/biblatex.
% No preâmbulo: \usepackage[style=abnt]{biblatex} e \addbibresource{referencias.bib}
% (o estilo abnt vem do pacote biblatex-abnt, disponível no CTAN/Overleaf).

@book{halliday2012,
  author    = {Halliday, David and Resnick, Robert and Walker, Jearl},
  title     = {Fundamentos de f{\'i}sica: mec{\^a}nica},
  volume    = {1},
  edition   = {9},
  publisher = {LTC},
  address   = {Rio de Janeiro},
  year      = {2012}
}

@book{vuolo2000,
  author    = {Vuolo, Jos{\'e} Henrique},
  title     = {Fundamentos da teoria de erros},
  edition   = {2},
  publisher = {Edgard Bl{\"u}cher},
  address   = {S{\~a}o Paulo},
  year      = {2000}
}
`

export const modelos: Modelo[] = [
  {
    id: 'markdown',
    nome: 'Markdown',
    arquivo: 'relatorio.md',
    descricao: 'Para Obsidian, GitHub ou Google Docs (cole e converta).',
    conteudo: modeloMarkdown,
  },
  {
    id: 'latex',
    nome: 'LaTeX',
    arquivo: 'relatorio.tex',
    descricao: 'Compila no Overleaf com pdflatex: tabela com siunitx e figura opcional.',
    conteudo: modeloLatex,
  },
  {
    id: 'bibtex',
    nome: 'BibTeX',
    arquivo: 'referencias.bib',
    descricao: 'Opcional: referências para quem usa BibTeX/biblatex.',
    conteudo: modeloBibtex,
  },
]

export const checklistRelatorio: string[] = [
  'Objetivo respondido na conclusão (número + incerteza)',
  'Toda medida tem incerteza e unidade',
  'Algarismos significativos coerentes com a incerteza',
  'Tabelas com unidade no cabeçalho e legenda',
  'Gráficos com eixos nomeados, unidade, ajuste e equação/R²',
  'Discussão compara com o valor esperado (discrepância relativa)',
  'Fontes de erro separadas em sistemáticas e aleatórias',
  'Referências em ABNT (roteiro, livros e manuais citados)',
  'Texto impessoal e no passado para o que foi feito',
  'Nomes, turma e data na identificação',
  'PDF final conferido: figuras legíveis e nenhum [colchete] sobrando',
]

export const criteriosAvaliacao: string[] = [
  'Objetivo claro e métodos que permitem repetir o experimento',
  'Tratamento de dados: incertezas, algarismos significativos e unidades',
  'Gráficos e tabelas adequados (não só um print da planilha)',
  'Discussão crítica: discrepância explicada, não só “erro humano”',
  'Conclusão respondendo ao objetivo',
  'Formatação e referências em ABNT',
]

export const CHAVE_CHECKLIST_RELATORIO = 'estudos-fisica-relatorios'
