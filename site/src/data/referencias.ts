// Referências sugeridas por disciplina.
// NÃO é a bibliografia oficial: essa fica no programa de cada turma (Portal do Estudante).
// A curadoria abaixo é nossa: clássicos que cobrem o conteúdo da ementa.

export interface Referencia {
  autores: string
  titulo: string
  nota?: string
}

const fg1: Referencia[] = [
  { autores: 'Halliday, Resnick & Walker', titulo: 'Fundamentos de Física, vol. 1: Mecânica', nota: 'O padrão do curso: teoria curta e muito exercício.' },
  { autores: 'Nussenzveig, H. M.', titulo: 'Curso de Física Básica, vol. 1: Mecânica', nota: 'Mais profundo; bom quando a intuição já está formada.' },
  { autores: 'Tipler & Mosca', titulo: 'Física para Cientistas e Engenheiros, vol. 1' },
]

const fg2: Referencia[] = [
  { autores: 'Halliday, Resnick & Walker', titulo: 'Fundamentos de Física, vol. 2: Gravitação, Ondas e Termodinâmica' },
  { autores: 'Nussenzveig, H. M.', titulo: 'Curso de Física Básica, vol. 2: Fluidos, Oscilações e Ondas, Calor' },
  { autores: 'Young & Freedman (Sears & Zemansky)', titulo: 'Física II: Termodinâmica e Ondas' },
]

const fg3: Referencia[] = [
  { autores: 'Halliday, Resnick & Walker', titulo: 'Fundamentos de Física, vol. 3: Eletromagnetismo' },
  { autores: 'Nussenzveig, H. M.', titulo: 'Curso de Física Básica, vol. 3: Eletromagnetismo' },
  { autores: 'Griffiths, D. J.', titulo: 'Introduction to Electrodynamics', nota: 'Mais formal; útil se você for para o bacharelado.' },
]

const fg4: Referencia[] = [
  { autores: 'Halliday, Resnick & Walker', titulo: 'Fundamentos de Física, vol. 4: Óptica e Física Moderna' },
  { autores: 'Nussenzveig, H. M.', titulo: 'Curso de Física Básica, vol. 4: Óptica, Relatividade e Física Quântica' },
  { autores: 'Hecht, E.', titulo: 'Optics' },
]

const lab: Referencia[] = [
  { autores: 'Vuolo, J. H.', titulo: 'Fundamentos da Teoria de Erros', nota: 'Leia antes do primeiro relatório.' },
  { autores: 'Taylor, J. R.', titulo: 'An Introduction to Error Analysis' },
  { autores: 'Apostila da turma', titulo: 'Roteiros do laboratório', nota: 'A fonte mais fiel é a apostila dos professores.' },
]

const calc1: Referencia[] = [
  { autores: 'Stewart, J.', titulo: 'Cálculo, vol. 1' },
  { autores: 'Guidorizzi, H. L.', titulo: 'Um Curso de Cálculo, vol. 1' },
  { autores: 'Spivak, M.', titulo: 'Calculus', nota: 'Para quem quer entender por que vale, não só aplicar.' },
]

const calc2: Referencia[] = [
  { autores: 'Stewart, J.', titulo: 'Cálculo, vol. 2' },
  { autores: 'Guidorizzi, H. L.', titulo: 'Um Curso de Cálculo, vol. 2' },
]

const calc3: Referencia[] = [
  { autores: 'Guidorizzi, H. L.', titulo: 'Um Curso de Cálculo, vol. 3' },
  { autores: 'Stewart, J.', titulo: 'Cálculo, vol. 2', nota: 'Integrais múltiplas e campos vetoriais.' },
]

const precalc: Referencia[] = [
  { autores: 'Iezzi, G. et al.', titulo: 'Fundamentos de Matemática Elementar, vols. 1 e 2' },
  { autores: 'Stewart, J.', titulo: 'Cálculo, vol. 1', nota: 'Os apêndices de revisão de funções bastam.' },
]

const algebra: Referencia[] = [
  { autores: 'Boldrini, J. L. et al.', titulo: 'Álgebra Linear' },
  { autores: 'Lay, D. C.', titulo: 'Álgebra Linear e suas Aplicações' },
]

const quimica: Referencia[] = [
  { autores: 'Brown, LeMay & Bursten', titulo: 'Química: a Ciência Central' },
  { autores: 'Atkins & Jones', titulo: 'Princípios de Química' },
]

const mecanicaGeral: Referencia[] = [
  { autores: 'Marion & Thornton', titulo: 'Classical Dynamics of Particles and Systems' },
  { autores: 'Taylor, J. R.', titulo: 'Classical Mechanics' },
  { autores: 'Lemos, N. A.', titulo: 'Mecânica Analítica' },
]

const mecanicaAnalitica: Referencia[] = [
  { autores: 'Lemos, N. A.', titulo: 'Mecânica Analítica' },
  { autores: 'Goldstein, H.', titulo: 'Classical Mechanics', nota: 'Referência avançada; não comece por ela.' },
]

const fisicaMat: Referencia[] = [
  { autores: 'Arfken, Weber & Harris', titulo: 'Mathematical Methods for Physicists' },
  { autores: 'Butkov, E.', titulo: 'Física Matemática' },
  { autores: 'Riley, Hobson & Bence', titulo: 'Mathematical Methods for Physics and Engineering' },
]

const termo: Referencia[] = [
  { autores: 'Zemansky & Dittman', titulo: 'Heat and Thermodynamics' },
  { autores: 'Callen, H. B.', titulo: 'Thermodynamics and an Introduction to Thermostatistics' },
  { autores: 'Salinas, S. R. A.', titulo: 'Introdução à Física Estatística' },
]

const estatistica: Referencia[] = [
  { autores: 'Reif, F.', titulo: 'Fundamentals of Statistical and Thermal Physics' },
  { autores: 'Pathria & Beale', titulo: 'Statistical Mechanics' },
  { autores: 'Salinas, S. R. A.', titulo: 'Introdução à Física Estatística' },
]

const modernaIntro: Referencia[] = [
  { autores: 'Eisberg & Resnick', titulo: 'Física Quântica' },
  { autores: 'Tipler & Llewellyn', titulo: 'Física Moderna' },
  { autores: 'Caruso, Oguri & Santoro', titulo: 'Física Moderna: Origens Clássicas e Fundamentos Quânticos' },
]

const mq1: Referencia[] = [
  { autores: 'Griffiths, D. J.', titulo: 'Introduction to Quantum Mechanics' },
  { autores: 'Cohen-Tannoudji, Diu & Laloë', titulo: 'Quantum Mechanics, vol. 1' },
  { autores: 'Piza, A. F. R. de T.', titulo: 'Mecânica Quântica' },
]

const mq2: Referencia[] = [
  { autores: 'Griffiths, D. J.', titulo: 'Introduction to Quantum Mechanics' },
  { autores: 'Cohen-Tannoudji, Diu & Laloë', titulo: 'Quantum Mechanics, vol. 2' },
  { autores: 'Sakurai, J. J.', titulo: 'Modern Quantum Mechanics', nota: 'Para depois que o básico estiver firme.' },
]

const relatividade: Referencia[] = [
  { autores: 'Taylor & Wheeler', titulo: 'Spacetime Physics' },
  { autores: 'Nussenzveig, H. M.', titulo: 'Curso de Física Básica, vol. 4', nota: 'Capítulos de relatividade.' },
]

const eletromagAvancado: Referencia[] = [
  { autores: 'Griffiths, D. J.', titulo: 'Introduction to Electrodynamics' },
  { autores: 'Reitz, Milford & Christy', titulo: 'Fundamentos da Teoria Eletromagnética' },
  { autores: 'Jackson, J. D.', titulo: 'Classical Electrodynamics', nota: 'Referência dura; não comece por ela.' },
]

const nuclear: Referencia[] = [
  { autores: 'Krane, K. S.', titulo: 'Introductory Nuclear Physics' },
  { autores: 'Tipler & Llewellyn', titulo: 'Física Moderna', nota: 'Capítulo de física nuclear, mais leve.' },
]

const estadoSolido: Referencia[] = [
  { autores: 'Kittel, C.', titulo: 'Introduction to Solid State Physics' },
  { autores: 'Ashcroft & Mermin', titulo: 'Solid State Physics', nota: 'Mais avançado, para consulta.' },
]

const estruturaMateria: Referencia[] = [
  { autores: 'Feynman, Leighton & Sands', titulo: 'Lições de Física de Feynman, vols. 1 e 2' },
  { autores: 'Tipler & Llewellyn', titulo: 'Física Moderna' },
]

const astronomia: Referencia[] = [
  { autores: 'Oliveira Filho, K. S. & Saraiva, M. F. O.', titulo: 'Astronomia e Astrofísica' },
  { autores: 'Carroll & Ostlie', titulo: 'An Introduction to Modern Astrophysics', nota: 'Pesado, mas completo.' },
]

const computacao: Referencia[] = [
  { autores: 'Menezes, N. N. C.', titulo: 'Introdução à Programação com Python' },
  { autores: 'Kernighan & Ritchie', titulo: 'C: A Linguagem de Programação', nota: 'O 2COP032 usa C.' },
]

const docencia: Referencia[] = [
  { autores: 'Libâneo, J. C.', titulo: 'Didática' },
  { autores: 'Carvalho, A. M. P. (org.)', titulo: 'Ensino de Física' },
]

const instrumentacao: Referencia[] = [
  { autores: 'Araújo, Abib & Tavares', titulo: 'Atividades Experimentais no Ensino de Física' },
  { autores: 'Carvalho, A. M. P. (org.)', titulo: 'Ensino de Física' },
]

const estagio: Referencia[] = [
  { autores: 'Pimenta, S. G. & Lima, M. S. L.', titulo: 'Estágio e Docência' },
  { autores: 'Carvalho, A. M. P. (org.)', titulo: 'Ensino de Física' },
]

const evolucao: Referencia[] = [
  { autores: 'Kuhn, T. S.', titulo: 'A Estrutura das Revoluções Científicas' },
  { autores: 'Westfall, R. S.', titulo: 'A Construção da Ciência Moderna' },
]

const histFilosofia: Referencia[] = [
  { autores: 'Kuhn, T. S.', titulo: 'A Estrutura das Revoluções Científicas' },
  { autores: 'Koyré, A.', titulo: 'Estudos de História do Pensamento Científico' },
]

const psicologia: Referencia[] = [
  { autores: 'Piaget, J.', titulo: 'Seis Estudos de Psicologia' },
  { autores: 'Vygotsky, L. S.', titulo: 'A Formação Social da Mente' },
]

const politicas: Referencia[] = [
  { autores: 'Saviani, D.', titulo: 'Política e Educação no Brasil' },
  { autores: 'Brasil', titulo: 'LDB – Lei 9.394/1996', nota: 'Leia a lei, não só o resumo.' },
]

const libras: Referencia[] = [
  { autores: 'Quadros, R. M. & Karnopp, L. B.', titulo: 'Língua Brasileira de Sinais: Estudos Linguísticos' },
  { autores: 'Gesser, A.', titulo: 'Libras? Que Língua É Essa?' },
]

const texto: Referencia[] = [
  { autores: 'Medeiros, J. B.', titulo: 'Redação Científica' },
  { autores: 'Blikstein, I.', titulo: 'Técnicas de Comunicação Escrita' },
]

const tcc: Referencia[] = [
  { autores: 'Gil, A. C.', titulo: 'Como Elaborar Projetos de Pesquisa' },
  { autores: 'Volpato, G. L.', titulo: 'Método Lógico para Redação Científica' },
]

const pesquisa: Referencia[] = [
  { autores: 'Gil, A. C.', titulo: 'Como Elaborar Projetos de Pesquisa' },
  { autores: 'Nardi, R. (org.)', titulo: 'Pesquisa em Ensino de Física' },
]

export const referencias: Record<string, Referencia[]> = {
  // Licenciatura
  '2EDU046': libras,
  '2FIS115': lab,
  '2FIS116': docencia,
  '2LET143': texto,
  '2MAT164': precalc,
  '2FIS117': fg1,
  '2FIS118': lab,
  '2FIS119': docencia,
  '2MAT165': calc1,
  '2FIS120': fg2,
  '2FIS121': lab,
  '2FIS122': docencia,
  '2MAT166': calc2,
  '2MAT167': algebra,
  '2EDU047': psicologia,
  '2FIS123': fg3,
  '2FIS124': lab,
  '2FIS125': docencia,
  '2MAT168': calc3,
  '2EST333': estagio,
  '2FIS126': fg4,
  '2FIS127': lab,
  '2FIS128': astronomia,
  '2FIS129': instrumentacao,
  '2EST334': estagio,
  '2FIS130': mecanicaGeral,
  '2FIS131': fisicaMat,
  '2FIS132': instrumentacao,
  '2EDU048': politicas,
  '2EST335': estagio,
  '2FIS133': lab,
  '2FIS134': mecanicaGeral,
  '2FIS135': modernaIntro,
  '2EST336': estagio,
  '2FIS136': eletromagAvancado,
  '2FIS137': modernaIntro,
  '2FIS138': lab,
  '2FIS139': evolucao,
  '2QUI199': quimica,
  '2EST337': estagio,
  '2FIS140': modernaIntro,
  '2FIS142': termo,
  '2FIS143': histFilosofia,
  '2QUI200': quimica,
  // Bacharelado
  '2FIS092': lab,
  '2MAT161': calc1,
  '2QUI198': quimica,
  '2FIS091': fg1,
  '2FIS090': estruturaMateria,
  '2FIS093': fg1,
  '2FIS095': lab,
  '2FIS096': fg3,
  '2MAT162': calc2,
  '2COP032': computacao,
  '2FIS094': fg2,
  '2FIS097': fisicaMat,
  '2MAT163': algebra,
  '2FIS098': lab,
  '2FIS099': modernaIntro,
  '2FIS101': fisicaMat,
  '2FIS102': mecanicaGeral,
  '2FIS103': eletromagAvancado,
  '2FIS100': modernaIntro,
  '2FIS104': eletromagAvancado,
  '2FIS105': mecanicaAnalitica,
  '2FIS106': termo,
  '2FIS107': pesquisa,
  '2TCC314': tcc,
  '2FIS108': relatividade,
  '2FIS109': mq1,
  '2FIS110': nuclear,
  '2FIS111': estatistica,
  '2FIS112': mq2,
  '2FIS113': evolucao,
  '2FIS114': estadoSolido,
}

export function referenciasDaDisciplina(codigo: string): Referencia[] {
  return referencias[codigo] ?? []
}

export function totalReferenciasUnicas(): number {
  const titulos = new Set<string>()
  for (const lista of Object.values(referencias)) {
    for (const r of lista) titulos.add(`${r.autores} — ${r.titulo}`)
  }
  return titulos.size
}
