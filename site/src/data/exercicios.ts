// Mapa de capítulos dos livros usados no curso.
// IMPORTANTE: não reproduzimos enunciados (direitos autorais dos autores/editoras).
// Só organizamos capítulos, tópicos e o vínculo com as disciplinas da UEL.

export interface Capitulo {
  numero: number
  titulo: string
  topicos: string[]
}

export interface Volume {
  id: string
  titulo: string
  disciplinas: string[]
  capitulos: Capitulo[]
}

export interface Livro {
  id: 'halliday' | 'stewart'
  titulo: string
  autores: string
  edicao: string
  volumes: Volume[]
}

const halliday = (numero: number, titulo: string, topicos: string[]): Capitulo => ({ numero, titulo, topicos })

export const livros: Livro[] = [
  {
    id: 'halliday',
    titulo: 'Fundamentos de Física',
    autores: 'Halliday, Resnick & Walker',
    edicao: '9ª edição',
    volumes: [
      {
        id: 'v1',
        titulo: 'Volume 1 · Mecânica',
        disciplinas: ['2FIS117', '2FIS093', '2FIS091', '2FIS118', '2FIS092'],
        capitulos: [
          halliday(1, 'Medição', ['unidades', 'algarismos significativos']),
          halliday(2, 'Movimento Retilíneo', ['cinemática 1D', 'aceleração']),
          halliday(3, 'Vetores', ['vetores', 'produto escalar e vetorial']),
          halliday(4, 'Movimento em Duas e Três Dimensões', ['projéteis', 'movimento circular']),
          halliday(5, 'Força e Movimento – I', ['leis de Newton', 'diagrama de corpo livre']),
          halliday(6, 'Força e Movimento – II', ['atrito', 'força centrípeta']),
          halliday(7, 'Energia Cinética e Trabalho', ['trabalho', 'teorema trabalho-energia']),
          halliday(8, 'Energia Potencial e Conservação da Energia', ['conservação de energia', 'forças conservativas']),
          halliday(9, 'Centro de Massa e Momento Linear', ['impulso', 'colisões']),
          halliday(10, 'Rotação', ['cinemática angular', 'momento de inércia', 'torque']),
          halliday(11, 'Rolamento, Torque e Momento Angular', ['rolamento', 'momento angular']),
        ],
      },
      {
        id: 'v2',
        titulo: 'Volume 2 · Gravitação, Ondas e Termodinâmica',
        disciplinas: ['2FIS120', '2FIS094', '2FIS121', '2FIS095'],
        capitulos: [
          halliday(12, 'Equilíbrio e Elasticidade', ['estática', 'elasticidade']),
          halliday(13, 'Gravitação', ['gravitação', 'órbitas']),
          halliday(14, 'Fluidos', ['hidrostática', 'Bernoulli']),
          halliday(15, 'Oscilações', ['MHS', 'oscilações amortecidas', 'ressonância']),
          halliday(16, 'Ondas – I', ['ondas', 'som']),
          halliday(17, 'Ondas – II', ['interferência', 'ondas estacionárias']),
          halliday(18, 'Temperatura, Calor e a Primeira Lei da Termodinâmica', ['calorimetria', 'primeira lei']),
          halliday(19, 'A Teoria Cinética dos Gases', ['gás ideal', 'distribuição de Maxwell-Boltzmann']),
          halliday(20, 'Entropia e a Segunda Lei da Termodinâmica', ['entropia', 'máquinas térmicas']),
        ],
      },
      {
        id: 'v3',
        titulo: 'Volume 3 · Eletromagnetismo',
        disciplinas: ['2FIS123', '2FIS096', '2FIS124'],
        capitulos: [
          halliday(21, 'Cargas Elétricas', ['Lei de Coulomb', 'carga elétrica']),
          halliday(22, 'Campos Elétricos', ['campo elétrico', 'dipolo']),
          halliday(23, 'Lei de Gauss', ['fluxo elétrico', 'Lei de Gauss']),
          halliday(24, 'Potencial Elétrico', ['potencial', 'energia potencial elétrica']),
          halliday(25, 'Capacitância', ['capacitores', 'dielétricos']),
          halliday(26, 'Corrente e Resistência', ['corrente', 'Lei de Ohm']),
          halliday(27, 'Circuitos', ['circuitos RC', 'kirchhoff']),
          halliday(28, 'Campos Magnéticos', ['força magnética', 'efeito Hall']),
          halliday(29, 'Campos Magnéticos Produzidos por Correntes', ['Biot-Savart', 'Lei de Ampère']),
          halliday(30, 'Indução e Indutância', ['Lei de Faraday', 'Lei de Lenz']),
          halliday(31, 'Oscilações Eletromagnéticas e Corrente Alternada', ['circuito RLC', 'corrente alternada']),
          halliday(32, 'Equações de Maxwell; Magnetismo da Matéria', ['equações de Maxwell', 'materiais magnéticos']),
        ],
      },
      {
        id: 'v4',
        titulo: 'Volume 4 · Óptica e Física Moderna',
        disciplinas: ['2FIS126', '2FIS127', '2FIS135', '2FIS099'],
        capitulos: [
          halliday(33, 'Ondas Eletromagnéticas', ['ondas EM', 'vetor de Poynting']),
          halliday(34, 'Imagens', ['espelhos', 'lentes']),
          halliday(35, 'Interferência', ['experiência de Young', 'películas finas']),
          halliday(36, 'Difração', ['fenda única', 'rede de difração']),
          halliday(37, 'Relatividade', ['transformações de Lorentz', 'relatividade restrita']),
          halliday(38, 'Fótons e Ondas de Matéria', ['efeito fotoelétrico', 'Compton', 'de Broglie']),
          halliday(39, 'Mais Ondas de Matéria', ['equação de Schrödinger', 'poço de potencial']),
          halliday(40, 'Tudo sobre os Átomos', ['átomo de hidrogênio', 'spin']),
          halliday(41, 'Condução de Eletricidade nos Sólidos', ['bandas de energia', 'semicondutores']),
          halliday(42, 'Física Nuclear', ['núcleo atômico', 'decaimento radioativo']),
          halliday(43, 'Energia Nuclear', ['fissão', 'fusão']),
          halliday(44, 'Quarks, Léptons e o Big Bang', ['partículas elementares', 'cosmologia']),
        ],
      },
    ],
  },
  {
    id: 'stewart',
    titulo: 'Cálculo',
    autores: 'James Stewart',
    edicao: 'vols. 1 e 2',
    volumes: [
      {
        id: 'v1',
        titulo: 'Volume 1 · Cálculo diferencial e integral',
        disciplinas: ['2MAT165', '2MAT161', '2MAT166', '2MAT162'],
        capitulos: [
          { numero: 1, titulo: 'Funções e Modelos', topicos: ['funções', 'modelos matemáticos'] },
          { numero: 2, titulo: 'Limites e Derivadas', topicos: ['limites', 'continuidade', 'definição de derivada'] },
          { numero: 3, titulo: 'Regras de Derivação', topicos: ['regra da cadeia', 'derivação implícita'] },
          { numero: 4, titulo: 'Aplicações da Derivação', topicos: ['máximos e mínimos', "L'Hôpital", 'gráficos'] },
          { numero: 5, titulo: 'Integrais', topicos: ['integral definida', 'teorema fundamental do cálculo'] },
          { numero: 6, titulo: 'Aplicações da Integração', topicos: ['áreas', 'volumes'] },
          { numero: 7, titulo: 'Técnicas de Integração', topicos: ['substituição', 'por partes', 'frações parciais'] },
          { numero: 8, titulo: 'Aplicações Adicionais da Integração', topicos: ['comprimento de arco', 'centro de massa'] },
          { numero: 9, titulo: 'Equações Diferenciais', topicos: ['EDO separáveis', 'modelos'] },
          { numero: 10, titulo: 'Equações Paramétricas e Coordenadas Polares', topicos: ['paramétricas', 'polares'] },
          { numero: 11, titulo: 'Sequências e Séries Infinitas', topicos: ['séries', 'Taylor'] },
        ],
      },
      {
        id: 'v2',
        titulo: 'Volume 2 · Cálculo vetorial e EDOs',
        disciplinas: ['2MAT168', '2FIS131'],
        capitulos: [
          { numero: 12, titulo: 'Vetores e a Geometria do Espaço', topicos: ['vetores 3D', 'planos'] },
          { numero: 13, titulo: 'Funções Vetoriais', topicos: ['curvas', 'comprimento de arco'] },
          { numero: 14, titulo: 'Derivadas Parciais', topicos: ['gradiente', 'máximos e mínimos'] },
          { numero: 15, titulo: 'Integrais Múltiplas', topicos: ['integrais duplas e triplas', 'mudança de variáveis'] },
          { numero: 16, titulo: 'Cálculo Vetorial', topicos: ['campos vetoriais', 'Green', 'Stokes', 'divergência'] },
          { numero: 17, titulo: 'Equações Diferenciais de Segunda Ordem', topicos: ['EDO de 2ª ordem'] },
        ],
      },
    ],
  },
]

export function livroPorId(id?: string): Livro {
  return livros.find((l) => l.id === id) ?? livros[0]
}

export const CHAVE_PROGRESSO = 'estudos-fisica-exercicios'
