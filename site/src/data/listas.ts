// Listas de exercícios resolvidas.
// Os enunciados são versões reformuladas a partir dos livros citados em cada
// lista (dados, hipóteses e itens explícitos); as resoluções são nossas.
// As figuras ficam em site/public/listas/figuras/.
import type { Livro } from './exercicios'

export interface FiguraLista {
  src: string
  alt: string
  legenda: string
  largura: number
  altura: number
  /** Ocupa a largura toda do bloco (gráficos e esquemas horizontais). */
  larga?: boolean
}

export interface ResolucaoLista {
  estrategia: string
  passos: string[]
  resposta: string
  atencao?: string
}

export type Nivel = 'basico' | 'medio' | 'avancado'

export const NIVEIS: Record<Nivel, string> = {
  basico: 'Básico',
  medio: 'Médio',
  avancado: 'Avançado',
}

export interface ExercicioLista {
  numero: number
  titulo: string
  marcadores: string[]
  /** HTML do enunciado (conteúdo próprio e confiável, não vem do usuário). */
  enunciado: string
  figura?: FiguraLista
  resolucao: ResolucaoLista
}

export interface Lista {
  id: string
  livroId: Livro['id']
  volumeId: string
  capitulo: number
  titulo: string
  subtitulo: string
  /** Código da disciplina na grade atual da UEL. */
  disciplina: string
  /** Tópicos cobertos, usados no filtro da página de listas. */
  topicos: string[]
  nivel: Nivel
  fonte: string
  orientacoes: string[]
  exercicios: ExercicioLista[]
}

export const listas: Lista[] = [
  {
    id: 'halliday-cap2',
    livroId: 'halliday',
    volumeId: 'v1',
    capitulo: 2,
    titulo: 'Movimento em uma dimensão',
    subtitulo: 'Capítulo 2 · 13 exercícios com resoluções',
    disciplina: '2FIS117',
    topicos: ['Cinemática 1D', 'Gráficos x×t', 'Queda livre'],
    nivel: 'medio',
    fonte:
      'Baseado em <em>Fundamentos de Física</em>, vol. 1 — Mecânica, 6ª edição, de David Halliday, Robert Resnick e Jearl Walker. Os enunciados foram reformulados para deixar explícitos os dados, as hipóteses e o que se pede em cada item; as resoluções são nossas.',
    orientacoes: [
      'Em todos os exercícios, adote <code>g = 9,8 m/s²</code> e despreze a resistência do ar, salvo quando o enunciado disser o contrário.',
      'Apresente os resultados com <strong>dois algarismos significativos</strong> e sempre acompanhados de unidade.',
      'Nos itens que pedem gráfico, use papel milimetrado ou quadriculado e identifique cada eixo com nome e unidade.',
      'Antes de entregar, confira se a unidade de cada resposta é coerente com a grandeza pedida.',
    ],
    exercicios: [
      {
        numero: 3,
        titulo: 'Velocidade média em um percurso de dois trechos',
        marcadores: ['velocidade média', 'gráfico x×t'],
        enunciado: `
<p>Um carro percorre uma estrada <strong>reta</strong>. No primeiro trecho, mantém velocidade constante de <span class="destaque">30 km/h</span> e percorre <span class="destaque">40 km</span>; em seguida, <strong>sem inverter o sentido de marcha</strong>, percorre mais <span class="destaque">40 km</span> com velocidade constante de <span class="destaque">60 km/h</span>.</p>
<p>Adotando como direção positiva <span class="vet">+x</span> o sentido inicial de percurso do carro, determine:</p>
<ol class="itens">
  <li>a <strong>velocidade média</strong> do carro ao longo de todo o percurso (deslocamento de 80 km), apresentando o resultado <strong>com o devido sinal</strong>;</li>
  <li>a <strong>velocidade escalar média</strong> do carro ao longo de todo o percurso, comparando-a com o resultado do item (a) e <strong>justificando</strong> a comparação;</li>
  <li>o esboço do gráfico da posição <em>x</em> em função do tempo <em>t</em>, com <em>x</em> em quilômetros e <em>t</em> em <strong>minutos</strong>, a partir da origem — e indique sobre o gráfico <strong>como a velocidade média do item (a) é determinada</strong>.</li>
</ol>`,
        resolucao: {
          estrategia:
            'Velocidade média é razão entre <em>deslocamento</em> e <em>tempo</em> — nunca média de velocidades. O item (c) é a leitura geométrica dessa mesma razão sobre o gráfico.',
          passos: [
            'Duração de cada trecho: <span class="m">t<sub>1</sub></span> = <span class="m">d<sub>1</sub>/v<sub>1</sub></span> = 40/30 = 4/3 h = <strong>80 min</strong>; <span class="m">t<sub>2</sub></span> = 40/60 = 2/3 h = <strong>40 min</strong>. Logo <span class="m">Δt</span> = 2 h = 120 min.',
            '<strong>(a)</strong> Não há inversão de sentido, então <span class="m">Δx</span> = +80 km e <span class="m">v</span><sub>méd</sub> = <span class="m">Δx/Δt</span> = 80/2 = <strong>+40 km/h</strong>.',
            '<strong>(b)</strong> A velocidade escalar média é a distância total sobre <span class="m">Δt</span>: 80 km/2 h = <strong>40 km/h</strong>. Coincide com (a) porque, sem retorno, a distância percorrida é igual ao módulo do deslocamento.',
            '<strong>(c)</strong> Com <em>x</em> em km e <em>t</em> em min: o trecho 1 vai de (0; 0) a (80; 40), com inclinação 0,50 km/min; o trecho 2 vai de (80; 40) a (120; 80), com inclinação 1,00 km/min. A velocidade média é a inclinação da <strong>secante</strong> que une o ponto inicial (0; 0) ao ponto final (120; 80): 80 km/120 min = 0,667 km/min = <strong>40 km/h</strong>.',
          ],
          resposta:
            '(a) +40 km/h; (b) 40 km/h; (c) inclinação da secante ligando (0; 0) a (120; 80).',
          atencao:
            '(30 + 60)/2 = 45 km/h é média aritmética, e só vale quando os dois trechos duram o mesmo tempo. Aqui duram 80 e 40 min.',
        },
      },
      {
        numero: 4,
        titulo: 'Avião diante de um terreno em aclive',
        marcadores: ['cinemática vetorial', 'trigonometria'],
        enunciado: `
<p>Um avião de caça voa em linha reta e <strong>na horizontal</strong>, a <span class="destaque">1300 km/h</span>, mantendo-se <span class="destaque">35 m</span> acima do ponto do terreno diretamente abaixo dele. Adiante, o terreno começa a subir com inclinação constante de <span class="destaque">4,3°</span> em relação à horizontal — uma rampa tão pouco inclinada que o piloto não a percebe a tempo.</p>
<p>Admitindo que o piloto identifica o obstáculo no instante em que ele se torna visível, que age imediatamente e que o avião <strong>mantém a rapidez de 1300 km/h</strong> durante a manobra, qual é o <strong>tempo disponível</strong>, em segundos, para que ele consiga evitar a colisão?</p>`,
        figura: {
          src: '/listas/figuras/fig-2-16-aviao.jpg',
          alt: 'Esquema de um avião de caça voando na horizontal a 35 m de altura; o terreno à frente sobe com inclinação de 4,3 graus.',
          legenda:
            'Fig. 2.16 — O avião mantém-se 35 m acima do ponto do terreno diretamente abaixo dele; o terreno à frente sobe 4,3°.',
          largura: 1378,
          altura: 340,
          larga: true,
        },
        resolucao: {
          estrategia:
            'O tempo é “distância horizontal percorrida ÷ rapidez”. A distância horizontal até o ponto em que o terreno já subiu 35 m sai de um triângulo retângulo com a inclinação de 4,3°.',
          passos: [
            'Rapidez em m/s: <span class="m">v</span> = 1300 ÷ 3,6 = <strong>361,1 m/s</strong>.',
            'Se o avião avança <span class="m">d</span> metros na horizontal, o terreno sobe <span class="m">d</span>·tan(4,3°). Para que alcance a altura do avião: <span class="m">d</span>·tan(4,3°) = 35 m, logo <span class="m">d</span> = 35/tan(4,3°) = <strong>465,5 m</strong>.',
            '<span class="m">t</span> = <span class="m">d/v</span> = 465,5/361,1 = <strong>1,29 s</strong>.',
          ],
          resposta: '<span class="m">t</span> ≈ <strong>1,3 s</strong>.',
          atencao:
            'Use 4,3° com a <em>horizontal</em>. Os 35 m são o cateto vertical do triângulo, mas quem aparece no denominador para achar o tempo é o cateto horizontal (465 m), não os 35 m.',
        },
      },
      {
        numero: 13,
        titulo: 'Distância percorrida a partir do gráfico v×t',
        marcadores: ['gráfico v×t', 'área sob a curva'],
        enunciado: `
<p>A Fig. 2.18 mostra o gráfico da velocidade escalar <em>v</em> em função do tempo <em>t</em> de um corredor, ao longo de uma corrida de 16 s. Em todo o intervalo a velocidade é <strong>positiva</strong>: o corredor não inverte o sentido da corrida em nenhum momento.</p>
<p>Determine a <strong>distância total</strong> que o corredor percorre durante os 16 s.</p>`,
        figura: {
          src: '/listas/figuras/fig-2-18-grafico-vt.jpg',
          alt: 'Gráfico da velocidade em função do tempo: sobe de 0 a 8 m/s em 2 s, mantém 8 m/s até 10 s, desce a 4 m/s em 12 s e mantém 4 m/s até 16 s.',
          legenda:
            'Fig. 2.18 — Gráfico <em>v</em>×<em>t</em> do corredor. A malha vai de 0 a 16 s no eixo <em>t</em> e de 0 a 10 m/s no eixo <em>v</em>. Os vértices da curva são (0; 0), (2; 8), (10; 8), (12; 4) e (16; 4), em segundos e metros por segundo.',
          largura: 888,
          altura: 560,
          larga: true,
        },
        resolucao: {
          estrategia:
            'A distância percorrida é a <strong>área sob o gráfico <em>v</em>×<em>t</em></strong>. Como a velocidade é positiva em todo o intervalo, a área dá a distância total.',
          passos: [
            'De 0 a 2 s: <strong>triângulo</strong> — (2 × 8)/2 = 8 m.',
            'De 2 a 10 s: <strong>retângulo</strong> — 8 s × 8 m/s = 64 m.',
            'De 10 a 12 s: <strong>trapézio</strong> — ((8 + 4)/2) × 2 = 12 m.',
            'De 12 a 16 s: <strong>retângulo</strong> — 4 s × 4 m/s = 16 m.',
          ],
          resposta: '8 + 64 + 12 + 16 = <strong>100 m</strong>.',
          atencao:
            'O trecho de 10 a 12 s é um trapézio. Tomar 8 m/s ou 4 m/s como altura única dá 16 m ou 8 m, em vez dos 12 m corretos.',
        },
      },
      {
        numero: 19,
        titulo: 'Próton com movimento uniformemente acelerado',
        marcadores: ['velocidade instantânea', 'aceleração'],
        enunciado: `
<p>Um próton se move ao longo do eixo <em>x</em> segundo a equação</p>
<span class="eq"><em>x</em> = 50 <em>t</em> + 10 <em>t</em>²</span>
<p>com <em>x</em> em metros e <em>t</em> em segundos. Determine:</p>
<ol class="itens">
  <li>a <strong>velocidade média</strong> do próton durante os <strong>primeiros 3,0 s</strong> de movimento;</li>
  <li>a <strong>velocidade instantânea</strong> do próton em <em>t</em> = 3,0 s;</li>
  <li>a <strong>aceleração instantânea</strong> do próton em <em>t</em> = 3,0 s.</li>
</ol>
<p>Em seguida, esboce os gráficos e indique, em cada um, o que se pede:</p>
<ol class="itens">
  <li>gráfico de <em>x</em> contra <em>t</em>: mostre <strong>como obter do gráfico</strong> a resposta do item (a);</li>
  <li>no mesmo gráfico de <em>x</em> contra <em>t</em>: indique <strong>onde</strong> está representada a resposta do item (b);</li>
  <li>gráfico de <em>v</em> contra <em>t</em>: indique <strong>onde</strong> está representada a resposta do item (c).</li>
</ol>`,
        resolucao: {
          estrategia:
            'A equação de <em>x</em> é a informação: derive para obter <em>v</em> e <em>a</em>. Os itens (d)–(f) são a leitura dos mesmos resultados no gráfico.',
          passos: [
            '<span class="m">x</span>(3) = 50(3) + 10(3)² = 150 + 90 = <strong>240 m</strong>.',
            '<strong>(a)</strong> <span class="m">v</span><sub>méd</sub> = <span class="m">Δx/Δt</span> = 240/3 = <strong>80 m/s</strong>.',
            '<strong>(b)</strong> <span class="m">v</span> = <span class="m">dx/dt</span> = 50 + 20t ⇒ <span class="m">v</span>(3) = 50 + 60 = <strong>110 m/s</strong>.',
            '<strong>(c)</strong> <span class="m">a</span> = <span class="m">dv/dt</span> = <strong>20 m/s²</strong>, constante.',
            '<strong>(d)</strong> <span class="m">x</span>(<em>t</em>) = 50<em>t</em> + 10<em>t</em>² é uma parábola que passa pela origem. A velocidade média do item (a) é a inclinação da <strong>secante</strong> de (0; 0) a (3; 240): 240/3 = 80 m/s.',
            '<strong>(e)</strong> A velocidade instantânea é a inclinação da <strong>tangente</strong> à curva em <em>t</em> = 3 s. Marque o ponto (3; 240) e desenhe a reta tangente: inclinação 110 m/s.',
            '<strong>(f)</strong> <span class="m">v</span>(<em>t</em>) = 50 + 20<em>t</em> é uma reta. Ela vale 110 m/s em <em>t</em> = 3 s, e sua <strong>inclinação</strong> é a aceleração: 20 m/s².',
          ],
          resposta: '(a) 80 m/s; (b) 110 m/s; (c) 20 m/s².',
          atencao:
            'A tangente (110 m/s) é mais íngreme que a secante (80 m/s) porque a curva é convexa — o próton está acelerando. E (a) confere com (<em>v</em>(0) + <em>v</em>(3))/2 = (50 + 110)/2 = 80 m/s, válida só porque a aceleração é constante.',
        },
      },
      {
        numero: 29,
        titulo: 'Elétron acelerado por campo elétrico',
        marcadores: ['aceleração constante', 'cinemática'],
        enunciado: `
<p>Um elétron entra, com velocidade escalar de <span class="destaque">1,5 × 10<sup>5</sup> m/s</span>, em uma região de <span class="destaque">1,0 cm</span> de comprimento onde é acelerado eletricamente (Fig. 2.20). Ao sair dessa região, sua velocidade escalar é de <span class="destaque">5,7 × 10<sup>6</sup> m/s</span>, <strong>no mesmo sentido</strong> da velocidade de entrada.</p>
<p>Supondo que a aceleração seja constante ao longo de todo o trajeto, determine <strong>seu valor</strong>.</p>`,
        figura: {
          src: '/listas/figuras/fig-2-20-eletron.jpg',
          alt: 'Esquema de um elétron atravessando uma região de aceleração elétrica de 1,0 cm de comprimento, ligado a uma fonte de alta voltagem.',
          legenda:
            'Fig. 2.20 — O elétron atravessa uma região de aceleração de 1,0 cm, mantendo a trajetória retilínea.',
          largura: 1120,
          altura: 828,
        },
        resolucao: {
          estrategia:
            'Aceleração constante, mas em vez de <span class="m">v</span> = <span class="m">v<sub>0</sub></span> + <span class="m">aΔt</span> use <span class="m">v</span>² = <span class="m">v<sub>0</sub></span>² + 2<span class="m">aΔx</span>: é a única equação do capítulo que dispensa o tempo.',
          passos: [
            'Converta o comprimento: <span class="m">Δx</span> = 1,0 cm = <strong>0,010 m</strong>.',
            'Isolando <span class="m">a</span>: <span class="m">a</span> = (<span class="m">v</span>² − <span class="m">v<sub>0</sub></span>²)/(2<span class="m">Δx</span>).',
            '<span class="m">a</span> = [(5,7×10<sup>6</sup>)² − (1,5×10<sup>5</sup>)²] / (2 × 0,010) = (3,249×10<sup>13</sup> − 2,25×10<sup>10</sup>)/0,020 ≈ <strong>1,6×10<sup>15</sup> m/s²</strong>.',
          ],
          resposta: '<span class="m">a</span> ≈ <strong>1,6×10<sup>15</sup> m/s²</strong>.',
          atencao:
            'O termo <span class="m">v<sub>0</sub></span>² é irrelevante aqui (2,25×10<sup>10</sup> contra 3,249×10<sup>13</sup>), então o resultado é praticamente <span class="m">v</span>²/2<span class="m">Δx</span>. Não troque 5,7×10<sup>6</sup> por 5,7 nem por 10<sup>6</sup>: isso desloca a resposta em ordens de grandeza.',
        },
      },
      {
        numero: 31,
        titulo: 'Freada de emergência',
        marcadores: ['desaceleração', 'gráficos'],
        enunciado: `
<p>Os freios do seu carro são capazes de produzir uma <strong>desaceleração constante de <span class="destaque">5,2 m/s²</span></strong>.</p>
<ol class="itens">
  <li>Estando a <span class="destaque">137 km/h</span> e avistando subitamente um policial rodoviário, qual é o <strong>tempo mínimo</strong> que você leva para reduzir a velocidade do carro <strong>abaixo</strong> do limite de <span class="destaque">90 km/h</span>?</li>
  <li>Esboce os gráficos de <em>x</em> contra <em>t</em> e de <em>v</em> contra <em>t</em> para essa desaceleração, adotando <em>x</em> = 0 e <em>t</em> = 0 <strong>no instante em que você aciona o freio</strong>.</li>
</ol>`,
        resolucao: {
          estrategia:
            'Desaceleração constante com alvo de velocidade: use <span class="m">v</span> = <span class="m">v<sub>0</sub></span> − <span class="m">a·t</span>. Converta as velocidades para m/s antes.',
          passos: [
            '<span class="m">v<sub>0</sub></span> = 137/3,6 = <strong>38,06 m/s</strong>; limite = 90/3,6 = <strong>25,0 m/s</strong>; <span class="m">a</span> = 5,2 m/s².',
            '<strong>(a)</strong> 25,0 = 38,06 − 5,2·<em>t</em> ⇒ <em>t</em> = (38,06 − 25,0)/5,2 = <strong>2,51 s</strong>.',
            '<strong>(b)</strong> <span class="m">x</span>(<em>t</em>) = 38,06<em>t</em> − 2,6<em>t</em>² e <span class="m">v</span>(<em>t</em>) = 38,06 − 5,2<em>t</em>, com <em>x</em> = 0 e <em>t</em> = 0 no instante em que o freio é acionado.',
          ],
          resposta:
            '(a) <em>t</em> ≈ <strong>2,5 s</strong>; (b) parábola abrindo para baixo (<em>x</em>) e reta decrescente (<em>v</em>).',
          atencao:
            '“Abaixo de 90 km/h” acontece logo <em>depois</em> dos 2,5 s: esse é o instante em que a velocidade chega exatamente ao limite. E 137 e 90 estão em km/h — usar esses números direto com <em>a</em> = 5,2 m/s² erra a resposta por um fator 3,6.',
        },
      },
      {
        numero: 32,
        titulo: 'Aceleração a partir do gráfico x×t',
        marcadores: ['gráfico x×t', 'aceleração média'],
        enunciado: `
<p>A Fig. 2.21 representa o movimento de uma partícula que se desloca ao longo de um eixo <em>x</em> com <strong>aceleração constante</strong>. O gráfico traz <strong>três pontos marcados</strong> sobre a curva.</p>
<p>Determine o <strong>módulo</strong> e o <strong>sentido</strong> da aceleração da partícula.</p>`,
        figura: {
          src: '/listas/figuras/fig-2-21-grafico-xt.jpg',
          alt: 'Gráfico da posição em função do tempo de uma partícula com aceleração constante, com pontos marcados em (0; -2), (1; 0) e (2; 6).',
          legenda:
            'Fig. 2.21 — Gráfico <em>x</em>×<em>t</em> da partícula. Os pontos marcados correspondem a (0 s; −2 m), (1 s; 0 m) e (2 s; 6 m).',
          largura: 642,
          altura: 656,
        },
        resolucao: {
          estrategia:
            'Com aceleração constante, <em>x</em>(<em>t</em>) é uma parábola, e a <strong>diferença entre deslocamentos consecutivos</strong> em intervalos iguais dá a aceleração — sem precisar derivar nada.',
          passos: [
            'Deslocamentos em intervalos iguais de 1 s: de 0 a 1 s, <span class="m">Δx</span> = 0 − (−2) = <strong>2 m</strong>; de 1 a 2 s, <span class="m">Δx</span> = 6 − 0 = <strong>6 m</strong>.',
            'A diferença entre eles é 6 − 2 = 4 m. Para movimento uniformemente acelerado, essa diferença vale <span class="m">a</span>·(<span class="m">Δt</span>)² com <span class="m">Δt</span> = 1 s, logo <span class="m">a</span> = <strong>4 m/s²</strong>.',
            '<strong>Sentido:</strong> os deslocamentos por intervalo <em>crescem</em> (2 m → 6 m), ou seja, a velocidade está aumentando. Como o movimento é para +<em>x</em>, a aceleração é para <strong>+x</strong>.',
            '<strong>Alternativa:</strong> ajustar <span class="m">x</span> = <span class="m">At</span>² + <span class="m">Bt</span> + <span class="m">C</span> pelos três pontos. <span class="m">C</span> = −2; <span class="m">A</span> + <span class="m">B</span> = 2; 4<span class="m">A</span> + 2<span class="m">B</span> = 8 ⇒ <span class="m">A</span> = 2, <span class="m">B</span> = 0. Como <span class="m">a</span> = 2<span class="m">A</span>, vem <span class="m">a</span> = 4 m/s².',
          ],
          resposta: '|a| = <strong>4,0 m/s²</strong>, no sentido <strong>+x</strong>.',
          atencao:
            'O ponto (0; −2) está sobre o eixo vertical, ou seja, em <em>t</em> = 0: é a posição <em>inicial</em>, não um instante negativo. E não diferencie a curva “a olho” — use os pontos marcados.',
        },
      },
      {
        numero: 41,
        titulo: 'Queda de uma chave de cano',
        marcadores: ['queda livre', 'gráficos y, v, a'],
        enunciado: `
<p>Em um canteiro de obras, uma chave de cano é <strong>liberada a partir do repouso</strong> de uma altura acima do nível do solo e chega ao chão com velocidade escalar de <span class="destaque">24 m/s</span>.</p>
<p>Adotando como <strong>+y</strong> o sentido vertical <strong>para baixo</strong>, com <em>y</em> = 0 no ponto de partida e <em>t</em> = 0 no instante da soltura, determine:</p>
<ol class="itens">
  <li>a <strong>altura</strong> de onde a chave caiu;</li>
  <li>o <strong>tempo</strong> que durou a queda;</li>
  <li>os gráficos de <em>y</em>, <em>v</em> e <em>a</em> contra <em>t</em> para o movimento completo da chave, <strong>da soltura até o impacto</strong> com o solo, no mesmo sistema de eixos.</li>
</ol>`,
        resolucao: {
          estrategia:
            'Queda livre com <strong>+y para baixo</strong> e soltura do repouso. Com <em>v</em><sub>0</sub> = 0, os termos de velocidade inicial somem.',
          passos: [
            '<strong>(a)</strong> <span class="m">h</span> = <span class="m">v</span>²/2<span class="m">g</span> = 24²/(2 × 9,8) = 576/19,6 = <strong>29,4 m</strong>.',
            '<strong>(b)</strong> <span class="m">t</span> = <span class="m">v/g</span> = 24/9,8 = <strong>2,45 s</strong>.',
            '<strong>(c)</strong> <span class="m">y</span>(<em>t</em>) = ½<span class="m">gt</span>² = 4,9<em>t</em>²: parábola abrindo para cima, partindo da origem. <span class="m">v</span>(<em>t</em>) = <span class="m">gt</span> = 9,8<em>t</em>: reta passando pela origem. <span class="m">a</span> = 9,8 m/s²: reta horizontal acima do eixo.',
          ],
          resposta:
            '(a) h ≈ <strong>29 m</strong>; (b) <em>t</em> ≈ <strong>2,4 s</strong>; (c) os três gráficos acima, de <em>t</em> = 0 a 2,45 s.',
          atencao:
            'Como a chave parte do repouso, não há termo de velocidade inicial. E com +y para baixo a aceleração é <strong>+9,8 m/s²</strong> — se você adotar +y para cima, todo o sinal troca e o gráfico de <em>a</em> fica abaixo do eixo.',
        },
      },
      {
        numero: 42,
        titulo: 'Pedra lançada do telhado de um prédio',
        marcadores: ['lançamento vertical', 'queda livre'],
        enunciado: `
<p>Do telhado de um prédio de <span class="destaque">30,0 m</span> de altura, um moleque atira uma pedra <strong>verticalmente para cima</strong>, com velocidade inicial de <span class="destaque">12,0 m/s</span> medida <strong>em relação ao solo</strong>.</p>
<p>Adotando como <strong>+y</strong> o sentido vertical para cima e o chão como <em>y</em> = 0, determine:</p>
<ol class="itens">
  <li>quanto tempo a pedra leva para <strong>atingir o solo</strong>;</li>
  <li>a <strong>velocidade escalar</strong> da pedra <strong>no instante do impacto</strong> com o solo.</li>
</ol>`,
        resolucao: {
          estrategia:
            'A pedra sobe, para e desce. O tempo total até o solo sai de <strong>uma única equação do 2º grau em <em>y</em></strong> — não da soma “tempo de subida + tempo de descida”.',
          passos: [
            'Origem no chão e +y para cima: <span class="m">y<sub>0</sub></span> = +30,0 m, <span class="m">v<sub>0</sub></span> = +12,0 m/s, <span class="m">a</span> = −9,8 m/s².',
            '<strong>(a)</strong> <span class="m">y</span>(<em>t</em>) = 0 ⇒ 30,0 + 12,0<em>t</em> − 4,9<em>t</em>² = 0 ⇒ 4,9<em>t</em>² − 12,0<em>t</em> − 30,0 = 0. <span class="m">Δ</span> = 12,0² + 4×4,9×30,0 = 144 + 588 = 732, logo <em>t</em> = [12,0 + √732]/9,8 = (12,0 + 27,06)/9,8 = <strong>3,99 s</strong>. (A raiz negativa, −1,54 s, não tem sentido físico.)',
            '<strong>(b)</strong> <span class="m">v</span> = <span class="m">v<sub>0</sub></span> − <span class="m">gt</span> = 12,0 − 9,8×3,99 = <strong>−27,1 m/s</strong>.',
          ],
          resposta:
            '(a) <em>t</em> ≈ <strong>4,0 s</strong>; (b) <strong>27 m/s para baixo</strong> (ou −27 m/s, já que +y aponta para cima).',
          atencao:
            'A pedra não cai do telhado: ela sobe por 12,0/9,8 = 1,2 s, ganhando 12,0²/(2×9,8) = 7,3 m acima do telhado, e só então desce os 37,3 m que separam o ponto mais alto do solo. Somar as duas etapas dá 4,0 s — mas pular esse raciocínio leva a alturas de queda erradas.',
        },
      },
      {
        numero: 43,
        titulo: 'Bola lançada verticalmente para cima',
        marcadores: ['altura máxima', 'gráficos y, v, a'],
        enunciado: `
<p>Uma bola é lançada <strong>verticalmente para cima</strong> a partir do nível do solo (<em>y</em> = 0, <em>t</em> = 0), com uma velocidade inicial que a leva a alcançar uma <strong>altura máxima de 50 m</strong> acima do solo. Adotando <strong>+y</strong> para cima, determine:</p>
<ol class="itens">
  <li>a <strong>velocidade inicial</strong> do lançamento;</li>
  <li>por quanto tempo a bola <strong>permanece no ar</strong>;</li>
  <li>os gráficos de <em>y</em>, <em>v</em> e <em>a</em> contra <em>t</em> para a bola. Nos gráficos de <em>y</em> e <em>v</em>, <strong>indique</strong> o instante em que a bola atinge a altura máxima de 50 m.</li>
</ol>`,
        resolucao: {
          estrategia:
            'A altura máxima informa a energia do lançamento; no ponto mais alto a velocidade é <strong>zero</strong>. Daí saem (a) e (b).',
          passos: [
            '<strong>(a)</strong> De <span class="m">h</span> = <span class="m">v<sub>0</sub></span>²/2<span class="m">g</span>: <span class="m">v<sub>0</sub></span> = √(2×9,8×50) = √980 = <strong>31,3 m/s</strong>.',
            '<strong>(b)</strong> Tempo de subida = <span class="m">v<sub>0</sub>/g</span> = 31,3/9,8 = 3,19 s. A descida tem a mesma duração, então o tempo no ar é 2×3,19 = <strong>6,39 s</strong>.',
            '<strong>(c)</strong> <span class="m">y</span>(<em>t</em>) = 31,3<em>t</em> − 4,9<em>t</em>²; <span class="m">v</span>(<em>t</em>) = 31,3 − 9,8<em>t</em>; <span class="m">a</span>(<em>t</em>) = −9,8 m/s². Os instantes a marcar nos dois primeiros gráficos são <strong><em>t</em> = 3,19 s</strong>, quando <em>y</em> = 50 m e <em>v</em> = 0.',
          ],
          resposta:
            '(a) <strong>31 m/s</strong>; (b) <strong>6,4 s</strong>; (c) gráficos acima, com o pico em <em>t</em> = 3,2 s.',
          atencao:
            'A aceleração é −9,8 m/s² em <strong>todo</strong> o percurso, inclusive na subida. O gráfico de <em>a</em> é uma reta horizontal <em>abaixo</em> do eixo, não uma reta que passa pela origem.',
        },
      },
      {
        numero: 51,
        titulo: 'Aceleração média de uma bola de argila no impacto',
        marcadores: ['aceleração média', 'intervalo curto'],
        enunciado: `
<p>Uma bola de argila úmida é <strong>soltada a partir do repouso</strong> e cai <span class="destaque">15,0 m</span> até atingir o solo. Ao tocar o chão, ela <strong>permanece em contato com ele durante <span class="destaque">20,0 ms</span></strong>, ao fim dos quais volta a ficar em repouso.</p>
<p>Trate a bola como uma partícula e adote como <strong>+y</strong> o sentido vertical para baixo. Determine a <strong>aceleração média da bola durante o intervalo em que ela permanece em contato com o solo</strong> — e não durante a queda.</p>`,
        resolucao: {
          estrategia:
            'A aceleração média pedida é <strong>apenas a do contato com o chão</strong>. A queda serve só para obter a velocidade de chegada.',
          passos: [
            'Velocidade de impacto, vinda dos 15,0 m de queda do repouso: <span class="m">v</span> = √2<span class="m">gh</span> = √(2×9,8×15,0) = √294 = <strong>17,1 m/s</strong>, para baixo.',
            'Contato de 20,0 ms = <strong>0,0200 s</strong>, durante o qual a velocidade vai de 17,1 m/s até zero.',
            '<span class="m">a</span><sub>méd</sub> = <span class="m">Δv/Δt</span> = (0 − 17,1)/0,0200 ≈ <strong>−8,6×10² m/s²</strong>.',
          ],
          resposta:
            '|a<sub>méd</sub>| ≈ <strong>8,6×10² m/s²</strong>, para cima (cerca de <strong>87 <em>g</em></strong>). Com +y para baixo: −8,6×10² m/s².',
          atencao:
            '20,0 ms é 0,0200 s, não 20,0 s. Converter esse milissegundo é a diferença entre 8,6×10² m/s² e 0,86 m/s² — e note que <span class="m">Δt</span> entra no denominador, então o erro de unidade aqui é de 1000 vezes.',
        },
      },
      {
        numero: 55,
        titulo: 'Gotas de água caindo de um chuveiro',
        marcadores: ['queda livre', 'instantes de lançamento'],
        enunciado: `
<p>Água pinga dos furos de um chuveiro localizado a <span class="destaque">200 cm</span> acima do piso. As gotas são liberadas em <strong>intervalos de tempo regulares e iguais</strong>, partindo do repouso e caindo em linha reta.</p>
<p>A <strong>primeira</strong> gota toca o piso no <strong>mesmo instante</strong> em que a <strong>quarta</strong> gota é liberada. Determine a que altura acima do piso estavam a <strong>segunda</strong> e a <strong>terceira</strong> gotas <strong>naquele instante</strong>.</p>`,
        resolucao: {
          estrategia:
            'A distância de queda é proporcional a <em>t</em>². Fixe o instante em que a primeira gota toca o piso e conte quantos intervalos <span class="m">Δt</span> cada uma já caiu.',
          passos: [
            'Chamando de <span class="m">Δt</span> o intervalo entre gotas: a primeira caiu durante <strong>3<span class="m">Δt</span></strong> (a quarta acabou de ser liberada, portanto caiu tempo zero).',
            '2,00 m = ½<span class="m">g</span>(3<span class="m">Δt</span>)² = 4,5<span class="m">gΔt</span>² ⇒ <span class="m">gΔt</span>² = 0,444 m.',
            '<strong>Segunda gota:</strong> caiu 2<span class="m">Δt</span>. Queda = ½<span class="m">g</span>(2<span class="m">Δt</span>)² = 2<span class="m">gΔt</span>² = 0,889 m. Altura = 2,00 − 0,889 = <strong>1,111 m</strong>.',
            '<strong>Terceira gota:</strong> caiu <span class="m">Δt</span>. Queda = ½<span class="m">gΔt</span>² = 0,222 m. Altura = 2,00 − 0,222 = <strong>1,778 m</strong>.',
          ],
          resposta:
            'Segunda gota a <strong>≈ 111 cm</strong> do piso; terceira gota a <strong>≈ 178 cm</strong> do piso.',
          atencao:
            'A primeira gota caiu 3<span class="m">Δt</span>, não <span class="m">Δt</span> — contar os intervalos errados desloca as duas respostas. E repare que a altura <em>cresce</em> do enunciado para o fim: a gota mais nova é a que está mais perto do chuveiro.',
        },
      },
      {
        numero: 56,
        titulo: 'Queda livre em um planeta distante',
        marcadores: ['gráfico y×t', 'queda livre'],
        enunciado: `
<p>Na figura de um planeta distante do sistema solar, uma bala é disparada <strong>verticalmente para cima</strong> a partir da superfície. A Fig. 2.23 mostra o gráfico da altura <em>y</em> da bala em função do tempo <em>t</em>, sendo <em>y</em> = 0 o ponto de disparo e <em>t</em> = 0 o instante do disparo.</p>
<p>Determine os <strong>módulos</strong> de:</p>
<ol class="itens">
  <li>da <strong>aceleração de queda livre</strong> no planeta;</li>
  <li>da <strong>velocidade inicial</strong> da bala.</li>
</ol>`,
        figura: {
          src: '/listas/figuras/fig-2-23-grafico-yt.jpg',
          alt: 'Gráfico da altura de uma bala em função do tempo: parte da origem, atinge o máximo em torno de 2,5 s e retorna a zero em 5 s.',
          legenda:
            'Fig. 2.23 — Gráfico <em>y</em>×<em>t</em> da bala: a curva parte da origem, atinge o ponto máximo e retorna a <em>y</em> = 0 em <em>t</em> = 5 s.',
          largura: 1304,
          altura: 760,
          larga: true,
        },
        resolucao: {
          estrategia:
            'São duas equações e duas incógnitas (<em>v</em><sub>0</sub> e <em>g</em>). Escolha dois pontos bem marcados do gráfico e resolva o sistema.',
          passos: [
            'A bala sobe e volta ao ponto de partida, então a parábola é simétrica: o topo ocorre na metade do tempo, <em>t</em><sub>pico</sub> = 5/2 = <strong>2,5 s</strong>. E <span class="m">y</span> = <span class="m">v<sub>0</sub>t</span> − ½<span class="m">gt</span>².',
            'Em <em>t</em> = 5 s a bala volta a <em>y</em> = 0: 0 = 5<span class="m">v<sub>0</sub></span> − ½<span class="m">g</span>×25 ⇒ <span class="m">v<sub>0</sub></span> = 2,5<span class="m">g</span>.',
            'No topo (<em>t</em> = 2,5 s, <em>y</em> = 25 m): 25 = 2,5<span class="m">v<sub>0</sub></span> − ½<span class="m">g</span>×6,25. Substituindo: 25 = 2,5(2,5<span class="m">g</span>) − 3,125<span class="m">g</span> = 3,125<span class="m">g</span> ⇒ <span class="m">g</span> = <strong>8,0 m/s²</strong>.',
            '<span class="m">v<sub>0</sub></span> = 2,5 × 8,0 = <strong>20 m/s</strong>.',
          ],
          resposta:
            '(a) |a| = <strong>8,0 m/s²</strong>; (b) <strong><span class="m">v<sub>0</sub></span> = 20 m/s</strong>.',
          atencao:
            'Não use <em>g</em> = 9,8 m/s²: aqui a queda acontece no planeta da figura, e o valor que o gráfico impõe é 8,0 m/s². Confira relendo o gráfico — o máximo é 25 m e o tempo total é 5 s, e é esse par que fecha o cálculo.',
        },
      },
    ],
  },
  {
    id: 'stewart-cap2',
    livroId: 'stewart',
    volumeId: 'v1',
    capitulo: 2,
    titulo: 'Limites e derivadas',
    subtitulo: 'Cálculo I · 6 exercícios com resoluções',
    disciplina: '2MAT165',
    topicos: ['Limites', 'Continuidade', 'Derivadas', 'Regras de derivação'],
    nivel: 'basico',
    fonte:
      'Exercícios próprios, alinhados aos tópicos do cap. 2 do Stewart (<em>Limites e Derivadas</em>). Enunciados e resoluções escritos para o estudos-física — nada copiado de listas de professores.',
    orientacoes: [
      'Em limites, substitua primeiro; se der indeterminação (0/0), manipule a expressão antes de concluir.',
      'Para provar que um limite existe, os <strong>laterais</strong> precisam coincidir.',
      'Nas derivadas, indique a regra usada antes de calcular.',
    ],
    exercicios: [
      {
        numero: 1,
        titulo: 'Limite por fatoração',
        marcadores: ['limites', 'indeterminação 0/0'],
        enunciado: String.raw`<p>Calcule $\lim_{x\to 2} \dfrac{x^2-4}{x-2}$.</p>`,
        resolucao: {
          estrategia: 'Substituir $x=2$ dá $0/0$: fatorar e cancelar antes de tomar o limite.',
          passos: [
            String.raw`$x^2-4 = (x-2)(x+2)$.`,
            String.raw`Para $x \neq 2$, $\dfrac{x^2-4}{x-2} = x+2$.`,
            String.raw`$\lim_{x\to 2}(x+2) = 4$.`,
          ],
          resposta: '$4$',
          atencao: String.raw`O limite não depende do valor da função em $x=2$: o cancelamento vale justamente porque $x \to 2$ não inclui $x=2$.`,
        },
      },
      {
        numero: 2,
        titulo: 'Limite com módulo',
        marcadores: ['limites laterais', 'existência do limite'],
        enunciado: String.raw`<p>Existe $\lim_{x\to 1} \dfrac{x-1}{|x-1|}$? Justifique.</p>`,
        resolucao: {
          estrategia:
            'Com $|x-1|$, calcule os limites laterais: o módulo muda de sinal em $x=1$.',
          passos: [
            String.raw`Para $x>1$: $|x-1| = x-1$ e o quociente vale $1$. Logo $\lim_{x\to 1^+} = 1$.`,
            String.raw`Para $x<1$: $|x-1| = -(x-1)$ e o quociente vale $-1$. Logo $\lim_{x\to 1^-} = -1$.`,
            'Como os laterais são diferentes, o limite não existe.',
          ],
          resposta: 'Não existe: os limites laterais valem $1$ e $-1$.',
          atencao: 'Ver só um lado não prova nada sobre a existência do limite.',
        },
      },
      {
        numero: 3,
        titulo: 'Derivada pela definição',
        marcadores: ['derivadas', 'definição'],
        enunciado: String.raw`<p>Use a definição $f'(x) = \lim_{h\to 0} \dfrac{f(x+h)-f(x)}{h}$ para derivar $f(x) = x^2 + 3x$.</p>`,
        resolucao: {
          estrategia:
            'Monte o quociente de Newton, simplifique até sumir o $h$ do denominador e só então tome $h \to 0$.',
          passos: [
            String.raw`$f(x+h)-f(x) = (x+h)^2+3(x+h)-(x^2+3x) = 2xh+h^2+3h$.`,
            String.raw`Dividindo por $h \neq 0$: $\dfrac{2xh+h^2+3h}{h} = 2x+h+3$.`,
            String.raw`$\lim_{h\to 0}(2x+h+3) = 2x+3$.`,
          ],
          resposta: "$f'(x) = 2x+3$",
          atencao: 'Não dá para tomar $h=0$ antes de cancelar o $h$ do denominador.',
        },
      },
      {
        numero: 4,
        titulo: 'Regra do produto',
        marcadores: ['derivadas', 'regra do produto'],
        enunciado: String.raw`<p>Derive $f(x) = x \operatorname{sen} x$.</p>`,
        resolucao: {
          estrategia: 'É um produto de duas funções: $(uv)\' = u\'v + uv\'$.',
          passos: [
            String.raw`$f'(x) = (x)' \operatorname{sen} x + x (\operatorname{sen} x)'$.`,
            String.raw`$= 1 \cdot \operatorname{sen} x + x \cos x$.`,
          ],
          resposta: String.raw`$f'(x) = \operatorname{sen} x + x\cos x$`,
          atencao: 'Derivar cada fator e multiplicar os resultados dá outra coisa: a regra do produto tem a soma.',
        },
      },
      {
        numero: 5,
        titulo: 'Regra da cadeia',
        marcadores: ['derivadas', 'regra da cadeia'],
        enunciado: String.raw`<p>Derive $f(x) = (2x+1)^5$.</p>`,
        resolucao: {
          estrategia: 'É uma composição $g(h(x))$: derive de fora para dentro, multiplicando pelas derivadas.',
          passos: [
            String.raw`$g(u) = u^5$ e $h(x) = 2x+1$.`,
            String.raw`$g'(u) = 5u^4$ e $h'(x) = 2$.`,
            String.raw`$f'(x) = 5(2x+1)^4 \cdot 2 = 10(2x+1)^4$.`,
          ],
          resposta: String.raw`$f'(x) = 10(2x+1)^4$`,
        },
      },
      {
        numero: 6,
        titulo: 'Reta tangente',
        marcadores: ['derivadas', 'reta tangente'],
        enunciado: String.raw`<p>Encontre a reta tangente a $y = x^3$ no ponto $x = 1$.</p>`,
        resolucao: {
          estrategia: 'Precisa do ponto de tangência e da inclinação: o ponto vem da função, a inclinação da derivada.',
          passos: [
            String.raw`$y(1) = 1$: o ponto é $(1, 1)$.`,
            String.raw`$y' = 3x^2$, então a inclinação em $x=1$ é $3$.`,
            String.raw`$y - 1 = 3(x-1)$, ou seja, $y = 3x - 2$.`,
          ],
          resposta: '$y = 3x - 2$',
          atencao: 'Usar o ponto $(1, 0)$ em vez de $(1, 1)$ é o erro clássico: o ponto de tangência pertence à curva.',
        },
      },
    ],
  },
]

export function listaPorId(id?: string): Lista | undefined {
  return listas.find((l) => l.id === id)
}

export function listasDoLivro(livroId: string): Lista[] {
  return listas.filter((l) => l.livroId === livroId)
}

export function listaDoCapitulo(livroId: string, volumeId: string, capitulo: number): Lista | undefined {
  return listas.find((l) => l.livroId === livroId && l.volumeId === volumeId && l.capitulo === capitulo)
}

function normalizar(s: string) {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export type OrdemListas = 'titulo' | 'disciplina' | 'nivel' | 'exercicios'

export const ORDENS: Record<OrdemListas, string> = {
  titulo: 'Título (A–Z)',
  disciplina: 'Disciplina',
  nivel: 'Nível',
  exercicios: 'Mais exercícios',
}

const PESO_NIVEL: Record<Nivel, number> = { basico: 0, medio: 1, avancado: 2 }

export interface FiltroListas {
  disciplina?: string
  topico?: string
  nivel?: string
  busca?: string
  ordem?: OrdemListas
}

/** Filtra as listas por disciplina, tópico, nível e texto livre; ordena conforme pedido. */
export function filtrarListas({
  disciplina = '',
  topico = '',
  nivel = '',
  busca = '',
  ordem = 'titulo',
}: FiltroListas = {}): Lista[] {
  const q = normalizar(busca.trim())
  const filtradas = listas.filter(
    (l) =>
      (!disciplina || l.disciplina === disciplina) &&
      (!topico || l.topicos.includes(topico)) &&
      (!nivel || l.nivel === nivel) &&
      (!q ||
        normalizar(
          `${l.titulo} ${l.subtitulo} ${l.topicos.join(' ')} ${l.exercicios
            .map((e) => e.titulo)
            .join(' ')}`,
        ).includes(q)),
  )
  return filtradas.sort((a, b) => {
    const porTitulo = a.titulo.localeCompare(b.titulo, 'pt-BR')
    if (ordem === 'disciplina') return a.disciplina.localeCompare(b.disciplina) || porTitulo
    if (ordem === 'nivel') return PESO_NIVEL[a.nivel] - PESO_NIVEL[b.nivel] || porTitulo
    if (ordem === 'exercicios') return b.exercicios.length - a.exercicios.length || porTitulo
    return porTitulo
  })
}

export function disciplinasDasListas(): string[] {
  return [...new Set(listas.map((l) => l.disciplina))].sort()
}

export function topicosDasListas(): string[] {
  return [...new Set(listas.flatMap((l) => l.topicos))].sort((a, b) => a.localeCompare(b, 'pt-BR'))
}

// Fonte para download (.md/.tex): o HTML vira texto, mantendo a matemática em
// $...$ — que tanto o Markdown quanto o LaTeX entendem.

function htmlParaTexto(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<li[^>]*>/gi, '\n- ')
    .replace(/<\/(p|li|ol|ul|div|h[1-6])>/gi, '\n\n')
    .replace(/<(strong|b)>/gi, '**')
    .replace(/<\/(strong|b)>/gi, '**')
    .replace(/<(em|i)>/gi, '_')
    .replace(/<\/(em|i)>/gi, '_')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function escaparTex(texto: string): string {
  // Fora de $...$: escapa os caracteres especiais do LaTeX.
  return texto
    .split(/(\$\$?[^$]+\$\$?)/g)
    .map((parte) =>
      parte.startsWith('$')
        ? parte
        : parte
            .replace(/([%&#_{}])/g, '\\$1')
            .replace(/</g, '$<$')
            .replace(/>/g, '$>$')
            .replace(/~/g, '\\textasciitilde{}')
            .replace(/\^/g, '\\textasciicircum{}'),
    )
    .join('')
}

export function listaParaMarkdown(l: Lista): string {
  const linhas: string[] = [
    `# ${l.titulo}`,
    '',
    l.subtitulo,
    '',
    `**Disciplina:** ${l.disciplina} · **Nível:** ${NIVEIS[l.nivel]}`,
    `**Tópicos:** ${l.topicos.join(', ')}`,
    '',
    '## Orientações',
    '',
    ...l.orientacoes.map((o) => `- ${htmlParaTexto(o)}`),
    '',
  ]
  for (const ex of l.exercicios) {
    linhas.push(
      `## Exercício ${ex.numero} · ${ex.titulo}`,
      '',
      htmlParaTexto(ex.enunciado),
      '',
      `**Resposta.** ${htmlParaTexto(ex.resolucao.resposta)}`,
      '',
    )
  }
  return linhas.join('\n')
}

export function exercicioParaTex(ex: ExercicioLista): string {
  return [
    `\\section*{Exercício ${ex.numero} --- ${escaparTex(ex.titulo)}}`,
    escaparTex(htmlParaTexto(ex.enunciado)),
    '',
    `\\textbf{Resposta.} ${escaparTex(htmlParaTexto(ex.resolucao.resposta))}`,
  ].join('\n')
}

export function listaParaTex(l: Lista): string {
  const corpo = l.exercicios.map(exercicioParaTex)
  return `\\documentclass[11pt]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage{amsmath,amssymb}
\\usepackage[a4paper,margin=2cm]{geometry}
\\title{${escaparTex(l.titulo)}}
\\author{estudos-física -- UEL}
\\begin{document}
\\maketitle
${corpo.join('\n\n')}
\\end{document}
`
}
