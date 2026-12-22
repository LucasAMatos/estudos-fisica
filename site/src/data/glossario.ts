// Glossário de termos de Física.
// Definições curtas, no tom do projeto, ligadas às disciplinas da grade e a outros termos.
// `verTambem` referencia ids de termos (ver idDoTermo), não nomes soltos.

export interface TermoBase {
  termo: string
  ingles?: string
  definicao: string
  area: string
  sinonimos?: string[]
  verTambem?: string[]
  disciplinas?: string[]
  /** Fórmula opcional em LaTeX, renderizada com KaTeX. */
  latex?: string
}

export interface Termo extends TermoBase {
  id: string
}

export function normalizar(s: string) {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export function idDoTermo(termo: string) {
  return normalizar(termo)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const termos: TermoBase[] = [
  // Matemática e vetores
  {
    termo: 'Vetor',
    ingles: 'vector',
    area: 'Matemática',
    definicao:
      'Grandeza que precisa de módulo, direção e sentido para ficar definida. Soma-se decompondo em componentes, não somando os números como se fossem escalares.',
    verTambem: ['escalar', 'componente', 'modulo'],
    disciplinas: ['2FIS117', '2MAT164'],
  },
  {
    termo: 'Escalar',
    ingles: 'scalar',
    area: 'Matemática',
    definicao:
      'Grandeza descrita só por um número com unidade: massa, tempo, temperatura. Pode multiplicar um vetor, mas não tem direção própria.',
    verTambem: ['vetor', 'modulo'],
    disciplinas: ['2FIS117'],
  },
  {
    termo: 'Componente',
    area: 'Matemática',
    definicao:
      'Cada uma das partes de um vetor ao longo dos eixos escolhidos (por exemplo, vx e vy). É a forma prática de somar vetores: soma-se componente a componente.',
    verTambem: ['vetor', 'modulo'],
    disciplinas: ['2FIS117', '2MAT164'],
  },
  {
    termo: 'Módulo',
    ingles: 'magnitude',
    area: 'Matemática',
    definicao:
      'O “tamanho” do vetor, sempre positivo ou nulo. Não confundir com o vetor inteiro nem com o valor absoluto escalar, apesar de a notação ser parecida.',
    verTambem: ['vetor', 'componente'],
    latex: '|\\vec{v}| = \\sqrt{v_x^2 + v_y^2 + v_z^2}',
    disciplinas: ['2FIS117', '2MAT164'],
  },

  // Cinemática
  {
    termo: 'Deslocamento',
    ingles: 'displacement',
    area: 'Mecânica',
    definicao:
      'Variação de posição: Δs = s_final − s_inicial. É vetorial e não se importa com o caminho percorrido; a distância percorrida, sim.',
    verTambem: ['velocidade', 'velocidade-media'],
    disciplinas: ['2FIS117'],
  },
  {
    termo: 'Velocidade',
    ingles: 'velocity',
    area: 'Mecânica',
    definicao:
      'Taxa de variação da posição no tempo. Como derivada, carrega sinal: velocidade negativa é andar no sentido negativo do eixo.',
    verTambem: ['deslocamento', 'aceleracao', 'derivada'],
    latex: '\\vec{v} = \\frac{d\\vec{s}}{dt}',
    disciplinas: ['2FIS117', '2MAT165'],
  },
  {
    termo: 'Velocidade média',
    area: 'Mecânica',
    definicao:
      'Deslocamento total dividido pelo intervalo de tempo: v̄ = Δs/Δt. É diferente da média das velocidades, exceto em casos especiais.',
    verTambem: ['velocidade', 'deslocamento'],
    latex: '\\bar{v} = \\frac{\\Delta s}{\\Delta t}',
    disciplinas: ['2FIS117'],
  },
  {
    termo: 'Aceleração',
    ingles: 'acceleration',
    area: 'Mecânica',
    definicao:
      'Taxa de variação da velocidade. Pode mudar o módulo, a direção ou o sentido da velocidade; no movimento circular, mesmo com velocidade constante em módulo, existe aceleração.',
    verTambem: ['velocidade', 'derivada', 'forca'],
    latex: '\\vec{a} = \\frac{d\\vec{v}}{dt}',
    disciplinas: ['2FIS117', '2MAT165'],
  },
  {
    termo: 'Queda livre',
    ingles: 'free fall',
    area: 'Mecânica',
    definicao:
      'Movimento só sob a gravidade, desprezando o ar: aceleração constante g, vertical e para baixo. Aqui a massa do objeto não muda o tempo de queda.',
    verTambem: ['aceleracao', 'peso', 'lancamento-obliquo'],
    disciplinas: ['2FIS117'],
  },
  {
    termo: 'Lançamento oblíquo',
    ingles: 'projectile motion',
    area: 'Mecânica',
    definicao:
      'Movimento com velocidade inicial inclinada sob gravidade: horizontal uniforme e vertical uniformemente acelerado. Os dois eixos são resolvidos separadamente.',
    verTambem: ['queda-livre', 'componente', 'aceleracao'],
    disciplinas: ['2FIS117'],
  },

  // Dinâmica
  {
    termo: 'Força',
    ingles: 'force',
    area: 'Mecânica',
    definicao:
      'Interação que pode alterar a velocidade de um corpo ou deformá-lo. É vetorial; a segunda lei de Newton liga a resultante à aceleração.',
    verTambem: ['inercia', 'peso', 'atrito'],
    latex: '\\vec{F}_{res} = m\\vec{a}',
    disciplinas: ['2FIS117'],
  },
  {
    termo: 'Inércia',
    ingles: 'inertia',
    area: 'Mecânica',
    definicao:
      'Resistência de um corpo a mudar seu estado de repouso ou de movimento. Não é uma força: é a tendência que a primeira lei descreve.',
    verTambem: ['forca', 'massa'],
    disciplinas: ['2FIS117'],
  },
  {
    termo: 'Massa',
    ingles: 'mass',
    area: 'Mecânica',
    definicao:
      'Medida da quantidade de matéria e da inércia de um corpo, em kg. É diferente de peso: a massa não muda com o local, o peso muda.',
    verTambem: ['peso', 'inercia', 'densidade'],
    disciplinas: ['2FIS117'],
  },
  {
    termo: 'Peso',
    ingles: 'weight',
    area: 'Mecânica',
    definicao:
      'Força da gravidade sobre a massa, em newtons. Na Lua sua massa é a mesma, mas o peso é menor porque g é menor.',
    verTambem: ['massa', 'forca'],
    latex: '\\vec{P} = m\\vec{g}',
    disciplinas: ['2FIS117'],
  },
  {
    termo: 'Força normal',
    ingles: 'normal force',
    area: 'Mecânica',
    definicao:
      'Contato que a superfície exerce perpendicular a ela sobre o corpo apoiado. Não é sempre igual ao peso: em plano inclinado, N = m·g·cos θ.',
    verTambem: ['peso', 'atrito', 'forca'],
    disciplinas: ['2FIS117'],
  },
  {
    termo: 'Atrito',
    ingles: 'friction',
    area: 'Mecânica',
    definicao:
      'Força de contato oposta ao deslizamento (ou à tendência dele). A versão estática é a que segura o objeto parado; a cinética atua enquanto ele desliza.',
    verTambem: ['forca-normal', 'forca', 'energia-cinetica'],
    disciplinas: ['2FIS117'],
  },
  {
    termo: 'Força elástica',
    ingles: 'spring force',
    area: 'Mecânica',
    definicao:
      'Força restauradora de uma mola, com x medido a partir do equilíbrio. O sinal negativo é o que a faz puxar de volta.',
    sinonimos: ['lei de Hooke'],
    verTambem: ['energia-potencial', 'equilibrio'],
    latex: '\\vec{F} = -k\\vec{x}',
    disciplinas: ['2FIS117'],
  },

  // Trabalho e energia
  {
    termo: 'Trabalho',
    ingles: 'work',
    area: 'Mecânica',
    definicao:
      'Energia transferida por uma força ao longo de um deslocamento. Se a força é perpendicular ao movimento, o trabalho dela é nulo.',
    verTambem: ['energia-cinetica', 'potencia', 'integral'],
    latex: 'W = \\int \\vec{F}\\cdot d\\vec{s}',
    disciplinas: ['2FIS117', '2MAT165'],
  },
  {
    termo: 'Potência',
    ingles: 'power',
    area: 'Mecânica',
    definicao:
      'Taxa de realização de trabalho, em watts (W). Diz mais que o trabalho: informa o quão rápido a energia é transferida.',
    verTambem: ['trabalho', 'derivada'],
    latex: 'P = \\frac{dW}{dt}',
    disciplinas: ['2FIS117'],
  },
  {
    termo: 'Energia cinética',
    ingles: 'kinetic energy',
    area: 'Mecânica',
    definicao:
      'Energia associada ao movimento. Depende do quadrado da velocidade, então dobrar v quadruplica K.',
    verTambem: ['energia-potencial', 'trabalho', 'conservacao-da-energia-mecanica'],
    latex: 'K = \\frac{1}{2}mv^2',
    disciplinas: ['2FIS117'],
  },
  {
    termo: 'Energia potencial',
    ingles: 'potential energy',
    area: 'Mecânica',
    definicao:
      'Energia armazenada pela posição ou pela configuração de um sistema: gravitacional, elástica e elétrica, por exemplo. Só faz sentido medir variações.',
    verTambem: ['energia-cinetica', 'forca-elastica', 'potencial-eletrico'],
    disciplinas: ['2FIS117'],
  },
  {
    termo: 'Conservação da energia mecânica',
    area: 'Mecânica',
    definicao:
      'Sem forças dissipativas, a soma da energia cinética com a potencial permanece constante: o que se perde em altura se ganha em velocidade. Com atrito, parte vira calor.',
    verTambem: ['energia-cinetica', 'energia-potencial', 'trabalho', 'entropia'],
    disciplinas: ['2FIS117'],
  },
  {
    termo: 'Impulso',
    ingles: 'impulse',
    area: 'Mecânica',
    definicao:
      'Força multiplicada pelo tempo de atuação, igual à variação do momento linear. É o motivo de air bags: aumentam o tempo para reduzir a força.',
    verTambem: ['momento-linear', 'forca'],
    latex: '\\vec{J} = \\int \\vec{F}\\,dt = \\Delta\\vec{p}',
    disciplinas: ['2FIS117'],
  },
  {
    termo: 'Momento linear',
    ingles: 'momentum',
    area: 'Mecânica',
    definicao:
      'Produto massa × velocidade. Em sistema isolado, a soma dos momentos lineares se conserva, mesmo em colisões.',
    sinonimos: ['quantidade de movimento'],
    verTambem: ['impulso', 'momento-angular', 'colisao'],
    latex: '\\vec{p} = m\\vec{v}',
    disciplinas: ['2FIS117'],
  },
  {
    termo: 'Colisão',
    ingles: 'collision',
    area: 'Mecânica',
    definicao:
      'Encontro entre corpos com troca de momento linear. É elástica quando a energia cinética se conserva; inelástica quando parte dela vira deformação ou calor.',
    verTambem: ['momento-linear', 'impulso', 'energia-cinetica'],
    disciplinas: ['2FIS117'],
  },

  // Rotação
  {
    termo: 'Torque',
    ingles: 'torque',
    area: 'Mecânica',
    definicao:
      'Tendência de uma força girar o corpo em torno de um eixo. Depende da distância ao eixo: por isso é mais fácil abrir uma porta longe da dobradiça.',
    sinonimos: ['momento de uma força'],
    verTambem: ['momento-de-inercia', 'momento-angular', 'equilibrio'],
    latex: '\\vec{\\tau} = \\vec{r} \\times \\vec{F}',
    disciplinas: ['2FIS117', '2FIS130'],
  },
  {
    termo: 'Momento de inércia',
    ingles: 'moment of inertia',
    area: 'Mecânica',
    definicao:
      'A “massa” da rotação: mede o quanto um corpo resiste a mudar seu movimento de rotação. Depende da massa e de como ela está distribuída em relação ao eixo.',
    verTambem: ['torque', 'momento-angular'],
    disciplinas: ['2FIS117', '2FIS130'],
  },
  {
    termo: 'Momento angular',
    ingles: 'angular momentum',
    area: 'Mecânica',
    definicao:
      'Versão rotacional do momento linear. Sem torque externo, se conserva — é o que explica a bailarina girar mais rápido ao recolher os braços.',
    verTambem: ['momento-linear', 'torque', 'momento-de-inercia'],
    latex: '\\vec{L} = \\vec{r} \\times \\vec{p} = I\\vec{\\omega}',
    disciplinas: ['2FIS117', '2FIS130'],
  },
  {
    termo: 'Centro de massa',
    ingles: 'center of mass',
    area: 'Mecânica',
    definicao:
      'Ponto que representa a posição média da massa do sistema. Para translação, o corpo inteiro pode ser tratado como se toda a massa estivesse ali.',
    verTambem: ['momento-linear', 'equilibrio'],
    disciplinas: ['2FIS117'],
  },
  {
    termo: 'Equilíbrio',
    ingles: 'equilibrium',
    area: 'Mecânica',
    definicao:
      'Estado em que a resultante das forças e a soma dos torques são nulos. Pode ser estável, instável ou indiferente, dependendo do que acontece após um pequeno empurrão.',
    verTambem: ['forca', 'torque', 'forca-elastica'],
    disciplinas: ['2FIS117'],
  },

  // Cálculo
  {
    termo: 'Limite',
    ingles: 'limit',
    area: 'Cálculo',
    definicao:
      'Valor para o qual uma função se aproxima quando a variável se aproxima de um ponto, sem necessariamente atingi-lo. É a base de derivada e integral.',
    verTambem: ['derivada', 'integral'],
    disciplinas: ['2MAT165'],
  },
  {
    termo: 'Derivada',
    ingles: 'derivative',
    area: 'Cálculo',
    definicao:
      'Taxa de variação instantânea de uma função: o limite do quociente Δy/Δx quando Δx tende a zero. Na Física, aparece como velocidade, aceleração, corrente e muito mais.',
    verTambem: ['limite', 'integral', 'taxa-de-variacao'],
    latex: "f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}",
    disciplinas: ['2MAT165', '2MAT161'],
  },
  {
    termo: 'Integral',
    ingles: 'integral',
    area: 'Cálculo',
    definicao:
      'Soma contínua de infinitos pedaços pequenos; acumula uma taxa ao longo de um intervalo. É a operação inversa da derivada (Teorema Fundamental do Cálculo).',
    verTambem: ['derivada', 'limite', 'trabalho'],
    latex: '\\int_a^b f(x)\\,dx',
    disciplinas: ['2MAT165', '2MAT166'],
  },
  {
    termo: 'Taxa de variação',
    ingles: 'rate of change',
    area: 'Cálculo',
    definicao:
      'Quanto uma grandeza muda por unidade de outra: Δy/Δx na média, dy/dx no instante. Se aparecer “por segundo” numa unidade, é taxa.',
    verTambem: ['derivada', 'limite'],
    disciplinas: ['2MAT165'],
  },

  // Medidas e laboratório
  {
    termo: 'Notação científica',
    area: 'Matemática',
    definicao:
      'Forma de escrever números como a × 10ⁿ, com 1 ≤ |a| < 10. Serve para ordens de grandeza extremas e para deixar claro quantos algarismos são significativos.',
    verTambem: ['algarismos-significativos'],
    disciplinas: ['2MAT164', '2FIS115'],
  },
  {
    termo: 'Algarismos significativos',
    area: 'Laboratório',
    definicao:
      'Dígitos de uma medida que carregam informação real, incluindo o último duvidoso. O resultado de um cálculo não pode ter mais precisão que o dado menos preciso.',
    verTambem: ['incerteza', 'notacao-cientifica'],
    disciplinas: ['2FIS115', '2FIS118'],
  },
  {
    termo: 'Incerteza',
    ingles: 'uncertainty',
    area: 'Laboratório',
    definicao:
      'Margem de dúvida de uma medida, geralmente expressa como valor ± incerteza com a mesma unidade. Propaga-se nos cálculos e deve ser arredondada junto com o resultado.',
    sinonimos: ['erro experimental'],
    verTambem: ['algarismos-significativos', 'desvio-padrao', 'erro-sistematico'],
    disciplinas: ['2FIS115', '2FIS118'],
  },
  {
    termo: 'Erro sistemático',
    area: 'Laboratório',
    definicao:
      'Desvio que se repete em uma direção, como balança descalibrada ou zero mal ajustado. Não some repetindo a medida; precisa de calibração ou de uma correção.',
    verTambem: ['incerteza', 'desvio-padrao'],
    disciplinas: ['2FIS115', '2FIS118'],
  },
  {
    termo: 'Desvio padrão',
    ingles: 'standard deviation',
    area: 'Laboratório',
    definicao:
      'Medida de espalhamento em torno da média. O desvio padrão da média (σ/√n) é o que costuma entrar na incerteza de uma medida repetida n vezes.',
    verTambem: ['incerteza', 'erro-sistematico'],
    latex: '\\sigma = \\sqrt{\\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})^2}',
    disciplinas: ['2FIS115', '2FIS118'],
  },

  // Fluidos
  {
    termo: 'Densidade',
    ingles: 'density',
    area: 'Fluidos',
    definicao:
      'Massa por unidade de volume, em kg/m³. A água tem cerca de 1000 kg/m³; quem tem densidade maior afunda.',
    verTambem: ['massa', 'pressao'],
    latex: '\\rho = \\frac{m}{V}',
    disciplinas: ['2FIS120'],
  },
  {
    termo: 'Pressão',
    ingles: 'pressure',
    area: 'Fluidos',
    definicao:
      'Força distribuída por área, em pascals (Pa). Em fluidos, cresce com a profundidade: ΔP = ρ·g·h.',
    verTambem: ['densidade', 'forca-normal'],
    latex: 'P = \\frac{F}{A}',
    disciplinas: ['2FIS120'],
  },

  // Termodinâmica
  {
    termo: 'Temperatura',
    ingles: 'temperature',
    area: 'Termodinâmica',
    definicao:
      'Grandeza que mede o grau de agitação térmica e determina o sentido do fluxo de calor. Em Kelvin, é usada nas leis dos gases; 0 °C = 273,15 K.',
    sinonimos: ['agitação térmica'],
    verTambem: ['calor', 'entropia', 'gas-ideal'],
    disciplinas: ['2FIS120', '2FIS142'],
  },
  {
    termo: 'Calor',
    ingles: 'heat',
    area: 'Termodinâmica',
    definicao:
      'Energia térmica em trânsito por diferença de temperatura, em joules. Não se “tem calor”: se transfere calor. O que um corpo tem é energia interna.',
    verTambem: ['temperatura', 'calor-especifico', 'energia-cinetica'],
    disciplinas: ['2FIS120', '2FIS142'],
  },
  {
    termo: 'Calor específico',
    ingles: 'specific heat',
    area: 'Termodinâmica',
    definicao:
      'Calor necessário para variar 1 °C (ou 1 K) em 1 kg de substância. A água tem c ≈ 4180 J/(kg·K), alto comparado ao dos metais.',
    verTambem: ['calor', 'temperatura'],
    latex: 'Q = mc\\Delta T',
    disciplinas: ['2FIS120', '2FIS142'],
  },
  {
    termo: 'Entropia',
    ingles: 'entropy',
    area: 'Termodinâmica',
    definicao:
      'Medida da desordem ou do número de microestados compatíveis com um macroestado. Em processo espontâneo isolado, nunca diminui: é a segunda lei.',
    verTambem: ['temperatura', 'calor', 'conservacao-da-energia-mecanica'],
    disciplinas: ['2FIS142', '2FIS106', '2FIS111'],
  },
  {
    termo: 'Gás ideal',
    ingles: 'ideal gas',
    area: 'Termodinâmica',
    definicao:
      'Modelo em que as moléculas não interagem além de colisões. Funciona bem em baixa densidade e alta temperatura.',
    verTambem: ['pressao', 'temperatura', 'entropia'],
    latex: 'PV = nRT',
    disciplinas: ['2FIS120', '2FIS142'],
  },

  // Ondas e óptica
  {
    termo: 'Onda',
    ingles: 'wave',
    area: 'Ondas',
    definicao:
      'Perturbação que transporta energia sem transportar matéria, propagando-se por um meio ou pelo vácuo (no caso eletromagnético). Classifica-se em mecânica ou eletromagnética, longitudinal ou transversal.',
    verTambem: ['comprimento-de-onda', 'frequencia', 'interferencia'],
    disciplinas: ['2FIS120', '2FIS126'],
  },
  {
    termo: 'Comprimento de onda',
    ingles: 'wavelength',
    area: 'Ondas',
    definicao:
      'Distância entre dois pontos equivalentes consecutivos da onda, em metros. Em ondas eletromagnéticas, é o que a cor agarra: cerca de 400 a 700 nm para a luz visível.',
    verTambem: ['onda', 'frequencia'],
    latex: '\\lambda',
    disciplinas: ['2FIS120', '2FIS126'],
  },
  {
    termo: 'Frequência',
    ingles: 'frequency',
    area: 'Ondas',
    definicao:
      'Número de ciclos por segundo, em hertz (Hz). Em luz, não muda ao trocar de meio; a velocidade e o comprimento de onda mudam.',
    verTambem: ['onda', 'periodo', 'comprimento-de-onda'],
    latex: 'f = \\frac{v}{\\lambda}',
    disciplinas: ['2FIS120', '2FIS126'],
  },
  {
    termo: 'Período',
    ingles: 'period',
    area: 'Ondas',
    definicao:
      'Tempo de um ciclo completo, em segundos. Em grandezas “por segundo”, período e frequência são inversos.',
    verTambem: ['frequencia', 'onda'],
    latex: 'T = \\frac{1}{f}',
    disciplinas: ['2FIS120'],
  },
  {
    termo: 'Amplitude',
    ingles: 'amplitude',
    area: 'Ondas',
    definicao:
      'Deslocamento máximo em relação ao equilíbrio. Em muitas ondas, a energia transportada é proporcional ao quadrado da amplitude.',
    verTambem: ['onda', 'interferencia'],
    disciplinas: ['2FIS120'],
  },
  {
    termo: 'Interferência',
    ingles: 'interference',
    area: 'Ondas',
    definicao:
      'Soma de duas ou mais ondas no mesmo ponto: construtiva quando estão em fase, destrutiva quando em oposição. É o que produz as franjas do experimento de Young.',
    verTambem: ['onda', 'difracao', 'ressonancia'],
    disciplinas: ['2FIS120', '2FIS126'],
  },
  {
    termo: 'Difração',
    ingles: 'diffraction',
    area: 'Ondas',
    definicao:
      'Espalhamento da onda ao contornar obstáculos ou passar por aberturas, ficando mais evidente quando o obstáculo tem tamanho comparável ao comprimento de onda.',
    verTambem: ['interferencia', 'onda'],
    disciplinas: ['2FIS126'],
  },
  {
    termo: 'Ressonância',
    ingles: 'resonance',
    area: 'Ondas',
    definicao:
      'Quando se excita um sistema na frequência natural, a amplitude cresce bastante, mesmo com pouca energia por ciclo. Pode ser útil (afinar instrumento) ou destrutiva (ponte de Tacoma).',
    verTambem: ['frequencia', 'amplitude', 'interferencia'],
    disciplinas: ['2FIS120'],
  },

  // Eletromagnetismo
  {
    termo: 'Carga elétrica',
    ingles: 'electric charge',
    area: 'Eletromagnetismo',
    definicao:
      'Propriedade que gera interação elétrica, em coulombs (C). Existe em dois sinais; cargas iguais se repelem e opostas se atraem, com força proporcional a 1/r².',
    verTambem: ['campo-eletrico', 'corrente-eletrica', 'potencial-eletrico'],
    disciplinas: ['2FIS123'],
  },
  {
    termo: 'Campo elétrico',
    ingles: 'electric field',
    area: 'Eletromagnetismo',
    definicao:
      'Força por unidade de carga em cada ponto, em N/C (ou V/m). É o “mapa” que diz como uma carga de teste se movimentaria.',
    verTambem: ['carga-eletrica', 'potencial-eletrico', 'forca'],
    latex: '\\vec{E} = \\frac{\\vec{F}}{q}',
    disciplinas: ['2FIS123', '2FIS103'],
  },
  {
    termo: 'Potencial elétrico',
    ingles: 'electric potential',
    area: 'Eletromagnetismo',
    definicao:
      'Energia potencial por unidade de carga, em volts (V). O campo aponta do maior para o menor potencial; a diferença de potencial é o “empurrão” da corrente.',
    verTambem: ['campo-eletrico', 'energia-potencial', 'corrente-eletrica'],
    latex: 'V = \\frac{U}{q}',
    disciplinas: ['2FIS123', '2FIS103'],
  },
  {
    termo: 'Corrente elétrica',
    ingles: 'electric current',
    area: 'Eletromagnetismo',
    definicao:
      'Fluxo de carga por unidade de tempo, em ampères (A). O sentido convencional é o do movimento de cargas positivas.',
    verTambem: ['carga-eletrica', 'resistencia', 'lei-de-ohm'],
    latex: 'i = \\frac{dQ}{dt}',
    disciplinas: ['2FIS123'],
  },
  {
    termo: 'Resistência',
    ingles: 'resistance',
    area: 'Eletromagnetismo',
    definicao:
      'Oposição à passagem da corrente, em ohms (Ω). Depende do material, do comprimento, da área e da temperatura; dissipa energia na forma de calor (efeito Joule).',
    verTambem: ['corrente-eletrica', 'lei-de-ohm', 'potencia'],
    disciplinas: ['2FIS123'],
  },
  {
    termo: 'Lei de Ohm',
    area: 'Eletromagnetismo',
    definicao:
      'Para resistores ôhmicos, tensão e corrente são proporcionais, com resistência constante. Não é uma lei universal: vale quando a resistência não depende da tensão aplicada.',
    verTambem: ['resistencia', 'corrente-eletrica', 'potencial-eletrico'],
    latex: 'V = Ri',
    disciplinas: ['2FIS123'],
  },
]

export const glossario: Termo[] = termos.map((t) => ({ ...t, id: idDoTermo(t.termo) }))

const porId = new Map(glossario.map((t) => [t.id, t]))

export function termoPorId(id: string): Termo | undefined {
  return porId.get(id)
}

export function letraDoTermo(t: Termo): string {
  const c = normalizar(t.termo).charAt(0).toUpperCase()
  return /[A-Z]/.test(c) ? c : '#'
}

export interface Grupo {
  letra: string
  termos: Termo[]
}

/** Agrupa por letra inicial e ordena em pt-BR; termos sem letra vão para o fim. */
export function agruparPorLetra(lista: Termo[] = glossario): Grupo[] {
  const mapa = new Map<string, Termo[]>()
  for (const t of lista) {
    const letra = letraDoTermo(t)
    const atual = mapa.get(letra) ?? []
    atual.push(t)
    mapa.set(letra, atual)
  }
  return [...mapa.entries()]
    .map(([letra, termosDaLetra]) => ({
      letra,
      termos: termosDaLetra.sort((a, b) => a.termo.localeCompare(b.termo, 'pt-BR')),
    }))
    .sort((a, b) =>
      a.letra === '#' ? 1 : b.letra === '#' ? -1 : a.letra.localeCompare(b.letra, 'pt-BR'),
    )
}

/** Filtro local: procura no termo, definição, área, sinônimos e equivalente em inglês. */
export function filtrarTermos(q: string, lista: Termo[] = glossario): Termo[] {
  const nq = normalizar(q.trim())
  if (!nq) return lista
  return lista.filter((t) =>
    normalizar(
      [t.termo, t.ingles ?? '', t.definicao, t.area, ...(t.sinonimos ?? [])].join(' '),
    ).includes(nq),
  )
}
