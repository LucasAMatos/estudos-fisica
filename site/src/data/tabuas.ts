// Tábua de derivadas e integrais. Fórmulas conferidas contra tabelas clássicas.
// O texto é LaTeX puro; a página renderiza com KaTeX e o download gera um .tex.

const tex = String.raw

export interface Formula {
  nome: string
  latex: string
  condicao?: string
}

export interface Secao {
  titulo: string
  formulas: Formula[]
}

export interface Tabua {
  id: 'derivadas' | 'integrais'
  titulo: string
  secoes: Secao[]
}

export const tabuas: Tabua[] = [
  {
    id: 'derivadas',
    titulo: 'Tábua de derivadas',
    secoes: [
      {
        titulo: 'Regras de derivação',
        formulas: [
          { nome: 'Soma', latex: tex`(f + g)' = f' + g'` },
          { nome: 'Produto', latex: tex`(fg)' = f'g + fg'` },
          { nome: 'Quociente', latex: tex`\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}` },
          { nome: 'Regra da cadeia', latex: tex`\big(f(g(x))\big)' = f'(g(x))\,g'(x)` },
        ],
      },
      {
        titulo: 'Funções elementares',
        formulas: [
          { nome: 'Constante', latex: tex`(c)' = 0` },
          { nome: 'Potência', latex: tex`(x^n)' = n\,x^{n-1}` },
          { nome: 'Exponencial natural', latex: tex`(e^x)' = e^x` },
          { nome: 'Exponencial', latex: tex`(a^x)' = a^x \ln a` },
          { nome: 'Logaritmo natural', latex: tex`(\ln x)' = \frac{1}{x}`, condicao: 'x > 0' },
          { nome: 'Logaritmo', latex: tex`(\log_a x)' = \frac{1}{x \ln a}` },
          { nome: 'Raiz quadrada', latex: tex`(\sqrt{x})' = \frac{1}{2\sqrt{x}}`, condicao: 'x > 0' },
        ],
      },
      {
        titulo: 'Trigonométricas e inversas',
        formulas: [
          { nome: 'Seno', latex: tex`(\sin x)' = \cos x` },
          { nome: 'Cosseno', latex: tex`(\cos x)' = -\sin x` },
          { nome: 'Tangente', latex: tex`(\tan x)' = \sec^2 x` },
          { nome: 'Cotangente', latex: tex`(\cot x)' = -\csc^2 x` },
          { nome: 'Secante', latex: tex`(\sec x)' = \sec x \tan x` },
          { nome: 'Cossecante', latex: tex`(\csc x)' = -\csc x \cot x` },
          { nome: 'Arco seno', latex: tex`(\arcsin x)' = \frac{1}{\sqrt{1-x^2}}`, condicao: '|x| < 1' },
          { nome: 'Arco cosseno', latex: tex`(\arccos x)' = -\frac{1}{\sqrt{1-x^2}}`, condicao: '|x| < 1' },
          { nome: 'Arco tangente', latex: tex`(\arctan x)' = \frac{1}{1+x^2}` },
        ],
      },
      {
        titulo: 'Hiperbólicas',
        formulas: [
          { nome: 'Seno hiperbólico', latex: tex`(\sinh x)' = \cosh x` },
          { nome: 'Cosseno hiperbólico', latex: tex`(\cosh x)' = \sinh x` },
          { nome: 'Tangente hiperbólica', latex: tex`(\tanh x)' = \operatorname{sech}^2 x` },
        ],
      },
    ],
  },
  {
    id: 'integrais',
    titulo: 'Tábua de integrais',
    secoes: [
      {
        titulo: 'Imediatas',
        formulas: [
          { nome: 'Potência', latex: tex`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C`, condicao: 'n ≠ -1' },
          { nome: 'Um sobre x', latex: tex`\int \frac{dx}{x} = \ln|x| + C`, condicao: 'x ≠ 0' },
          { nome: 'Exponencial natural', latex: tex`\int e^x\,dx = e^x + C` },
          { nome: 'Exponencial', latex: tex`\int a^x\,dx = \frac{a^x}{\ln a} + C` },
          { nome: 'Seno', latex: tex`\int \sin x\,dx = -\cos x + C` },
          { nome: 'Cosseno', latex: tex`\int \cos x\,dx = \sin x + C` },
          { nome: 'Tangente', latex: tex`\int \tan x\,dx = -\ln|\cos x| + C` },
          { nome: 'Cotangente', latex: tex`\int \cot x\,dx = \ln|\sin x| + C` },
          { nome: 'Secante ao quadrado', latex: tex`\int \sec^2 x\,dx = \tan x + C` },
          { nome: 'Cossecante ao quadrado', latex: tex`\int \csc^2 x\,dx = -\cot x + C` },
          { nome: 'Secante', latex: tex`\int \sec x\,dx = \ln|\sec x + \tan x| + C` },
          { nome: 'Cossecante', latex: tex`\int \csc x\,dx = \ln|\csc x - \cot x| + C` },
          { nome: 'Logaritmo natural', latex: tex`\int \ln x\,dx = x\ln x - x + C` },
          { nome: 'Arco tangente', latex: tex`\int \frac{dx}{1+x^2} = \arctan x + C` },
          { nome: 'Arco seno', latex: tex`\int \frac{dx}{\sqrt{1-x^2}} = \arcsin x + C` },
          { nome: 'Seno hiperbólico', latex: tex`\int \sinh x\,dx = \cosh x + C` },
          { nome: 'Cosseno hiperbólico', latex: tex`\int \cosh x\,dx = \sinh x + C` },
        ],
      },
      {
        titulo: 'Técnicas',
        formulas: [
          { nome: 'Substituição', latex: tex`\int f(g(x))\,g'(x)\,dx = \int f(u)\,du` },
          { nome: 'Por partes', latex: tex`\int u\,dv = uv - \int v\,du` },
          { nome: 'Logarítmica', latex: tex`\int \frac{f'(x)}{f(x)}\,dx = \ln|f(x)| + C` },
          {
            nome: 'Frações parciais',
            latex: tex`\int \frac{dx}{x^2-a^2} = \frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right| + C`,
          },
          { nome: 'Quadrática', latex: tex`\int \frac{dx}{x^2+a^2} = \frac{1}{a}\arctan\frac{x}{a} + C` },
          {
            nome: 'Raiz quadrática',
            latex: tex`\int \frac{dx}{\sqrt{a^2-x^2}} = \arcsin\frac{x}{a} + C`,
          },
        ],
      },
      {
        titulo: 'Especiais',
        formulas: [
          { nome: 'Gaussiana', latex: tex`\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}` },
          { nome: 'Exponencial decaída', latex: tex`\int_0^{\infty} e^{-ax}\,dx = \frac{1}{a}`, condicao: 'a > 0' },
          { nome: 'Gama / fatorial', latex: tex`\int_0^{\infty} x^n e^{-x}\,dx = n!` },
          {
            nome: 'Exponencial vezes seno',
            latex: tex`\int e^{ax}\sin(bx)\,dx = \frac{e^{ax}}{a^2+b^2}\,(a\sin bx - b\cos bx) + C`,
          },
          {
            nome: 'Exponencial vezes cosseno',
            latex: tex`\int e^{ax}\cos(bx)\,dx = \frac{e^{ax}}{a^2+b^2}\,(a\cos bx + b\sin bx) + C`,
          },
          {
            nome: 'Semicírculo',
            latex: tex`\int \sqrt{a^2-x^2}\,dx = \frac{x}{2}\sqrt{a^2-x^2} + \frac{a^2}{2}\arcsin\frac{x}{a} + C`,
          },
          { nome: 'Sinc', latex: tex`\int_0^{\infty} \frac{\sin x}{x}\,dx = \frac{\pi}{2}` },
        ],
      },
    ],
  },
]

export function tabuaPorId(id?: string): Tabua {
  return tabuas.find((t) => t.id === id) ?? tabuas[0]
}
