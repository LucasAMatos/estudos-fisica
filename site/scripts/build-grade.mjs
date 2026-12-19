// Gera src/data/grade.json a partir de docs/grade-curricular.md.
// O markdown continua sendo a fonte da verdade; o site só consome o resultado.
import { readFileSync, writeFileSync } from 'node:fs'

const sourceUrl = new URL('../../docs/grade-curricular.md', import.meta.url)
const outUrl = new URL('../src/data/grade.json', import.meta.url)

const md = readFileSync(sourceUrl, 'utf8')
const lines = md.split(/\r?\n/)
const ementas = loadEmentas()

const normalize = (s) => s.normalize('NFC')

// --- metadados (tabela resumo) ---
const meta = { licenciatura: {}, bacharelado: {} }
const metaRows = { Turno: 'turno', 'Duração média': 'duracao', 'Carga horária total': 'carga', Foco: 'foco' }
let inMetaTable = false
for (const line of lines) {
  const cells = splitRow(line)
  if (!cells) continue
  if (cells[1] === 'Licenciatura' && cells[2] === 'Bacharelado') {
    inMetaTable = true
    continue
  }
  if (inMetaTable) {
    const key = metaRows[cells[0]]
    if (key) {
      meta.licenciatura[key] = normalize(cells[1])
      meta.bacharelado[key] = normalize(cells[2])
    } else if (cells[0] && !cells[0].startsWith('-')) {
      inMetaTable = false
    }
  }
}

// --- matrizes ---
const cursos = { licenciatura: [], bacharelado: [] }
let curso = null
let anoAtual = null
const byAno = { licenciatura: {}, bacharelado: {} }

for (const line of lines) {
  if (/^##\s+Licenciatura/i.test(line)) { curso = 'licenciatura'; anoAtual = null; continue }
  if (/^##\s+Bacharelado/i.test(line)) { curso = 'bacharelado'; anoAtual = null; continue }
  if (/^##\s+/.test(line)) { curso = null; anoAtual = null; continue }

  const ano = line.match(/^###\s+(\d)º ano/)
  if (curso && ano) {
    anoAtual = `${ano[1]}º ano`
    byAno[curso][anoAtual] ??= []
    if (!cursos[curso].some((a) => a.ano === anoAtual)) cursos[curso].push({ ano: anoAtual, disciplinas: byAno[curso][anoAtual] })
    continue
  }

  if (!curso || !anoAtual) continue
  const cells = splitRow(line)
  if (!cells || !/^2[A-Z]{2,4}\d{2,3}$/.test(cells[0])) continue

  const [codigo, nome, oferta, ch, prereq] = cells
  byAno[curso][anoAtual].push({
    codigo,
    nome: normalize(nome),
    oferta,
    ch: Number(ch) || 0,
    prereq: prereq ? normalize(prereq) : null,
    prereqCodes: [],
  })
}

// Resolve os pré-requisitos (que vêm como nomes) para códigos de disciplina.
for (const cursoId of Object.keys(cursos)) {
  const todas = cursos[cursoId].flatMap((a) => a.disciplinas)
  for (const d of todas) {
    d.prereqCodes = resolvePrereqCodes(d.prereq, todas)
    d.ementa = ementas.get(d.codigo) ?? null
  }
}

const data = { meta, cursos }
writeFileSync(outUrl, JSON.stringify(data, null, 2) + '\n')

const total = (c) => c.reduce((n, a) => n + a.disciplinas.length, 0)
console.log(`grade.json gerado: licenciatura ${total(cursos.licenciatura)} disciplinas, bacharelado ${total(cursos.bacharelado)}.`)

function splitRow(line) {
  const t = line.trim()
  if (!t.startsWith('|') || !t.endsWith('|')) return null
  const cells = t.slice(1, -1).split('|').map((c) => c.trim())
  if (cells.every((c) => /^:?-{3,}:?$/.test(c))) return null // linha separadora
  return cells
}

const STOPWORDS = new Set(['E', 'DE', 'DA', 'DO', 'DAS', 'DOS', 'A', 'O', 'AS', 'OS', 'À', 'AO', 'EM', 'NA', 'NO', 'PARA'])

function norm(s) {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/\s+/g, ' ')
    .trim()
}

function resolvePrereqCodes(raw, disciplinas) {
  if (!raw) return []
  if (/INTEGRALIZAD/i.test(norm(raw))) return []

  const tokens = raw
    .split(/\s+e\s+/i)
    .map((t) => t.replace(/[.…]+$/, '').trim())
    .filter(Boolean)

  const codes = []
  for (const token of tokens) {
    const t = norm(token)
    if (!t || /^\d+[ºo]?$/.test(t)) continue

    let match = disciplinas.find((d) => norm(d.nome) === t)
    if (!match) match = disciplinas.find((d) => norm(d.nome).startsWith(t))
    if (!match) {
      const words = t.split(' ').filter((w) => w.length > 1 || /^[IVX]+$/.test(w))
      if (words.length) {
        match = disciplinas.find((d) => {
          const n = norm(d.nome)
          return words.every((w) => new RegExp(`\\b${w}\\b`).test(n))
        })
      }
    }
    if (match) codes.push(match.codigo)
  }
  return [...new Set(codes)]
}

// Lê os textos de ementa extraídos dos PDFs oficiais (PROGRAD 2025) e
// devolve um mapa código -> ementa.
function loadEmentas() {
  const files = [
    new URL('./data/ementas-licenciatura.txt', import.meta.url),
    new URL('./data/ementas-bacharelado.txt', import.meta.url),
  ]
  const map = new Map()
  for (const file of files) {
    const lines = readFileSync(file, 'utf8').split(/\r?\n/)
    let atual = null
    let nomeEmContinuacao = false
    for (const line of lines) {
      const t = line.trim()
      if (!t) continue
      if (/^-+ pagina -+$/.test(t)) continue
      if (/^\dª Série$/.test(t)) continue

      const header = t.match(/^(2[A-Z]{2,4}\d{2,3})\s{2,}(.+)$/)
      if (header) {
        atual = { codigo: header[1], nome: header[2], partes: [] }
        map.set(header[1], atual)
        nomeEmContinuacao = true
        continue
      }
      if (!atual) continue
      if (nomeEmContinuacao && /^[A-ZÁÉÍÓÚÂÊÔÃÕÇ0-9 :\-–()\/,]+$/.test(t)) {
        atual.nome += ' ' + t
        continue
      }
      nomeEmContinuacao = false
      atual.partes.push(t)
    }
  }
  return new Map([...map].map(([codigo, v]) => [codigo, v.partes.join(' ').replace(/\s+/g, ' ').trim()]))
}
