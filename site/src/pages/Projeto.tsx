import { Link } from 'react-router-dom'
import LinkExterno from '../components/LinkExterno'
import Sumario from '../components/Sumario'

export default function Projeto() {
  return (
    <>
      <div className="page-head">
        <p className="eyebrow">Sobre o projeto</p>
        <h1>O que é o estudos-física</h1>
        <p className="lead">
          Um site de apoio para quem cursa Física na UEL: a grade do curso, o que cada disciplina pede,
          o que ler e as ferramentas do dia a dia de prova.
        </p>
      </div>

      <Sumario />

      <section className="section">
        <h2>Para quem é</h2>
        <ul>
          <li>Calouro que quer entender a grade antes do primeiro semestre começar.</li>
          <li>Veterano decidindo o que pegar, o que trava o quê e o que estudar antes.</li>
          <li>Quem vai prestar prova, monitoria ou iniciação científica e precisa de material organizado.</li>
          <li>Professor ou colega que quer contribuir com conteúdo.</li>
        </ul>
      </section>

      <section className="section">
        <h2>Os princípios</h2>
        <ol>
          <li><strong>Direto ao ponto.</strong> Resposta primeiro, contexto depois.</li>
          <li><strong>Estudante para estudante.</strong> Sem "academicês" quando uma frase simples resolve.</li>
          <li><strong>Honesto sobre dificuldade.</strong> Não tem "é fácil, basta estudar".</li>
          <li><strong>Aberto.</strong> Conteúdo e código sob licença MIT, no GitHub.</li>
        </ol>
      </section>

      <section className="section">
        <h2>Como funciona</h2>
        <p>
          O conteúdo mora em Markdown no repositório (<code>docs/</code>), que é a fonte da verdade. O site é
          uma SPA em React que lê esse material em build, e a busca, as tábuas e o fluxograma consomem os
          mesmos dados. A grade e as ementas vêm dos documentos oficiais da UEL (Catálogo da PROGRAD).
        </p>
        <p>
          Recebeu sugestão pelo formulário? Ela é guardada num banco D1 na Cloudflare e revisada por uma
          pessoa. Nenhum texto enviado é executado.
        </p>
      </section>

      <section className="section">
        <h2>Contribua</h2>
        <p>
          Achou erro, faltou disciplina, quer mandar um resumo ou um modelo? Abra uma issue no{' '}
          <LinkExterno href="https://github.com/LucasAMatos/estudos-fisica">GitHub</LinkExterno> ou use o{' '}
          <Link to="/sugestoes">formulário de sugestões</Link>.
        </p>
      </section>

      <section className="section">
        <h2>Licença</h2>
        <p className="muted">
          MIT © 2026 Lucas Matos. O conteúdo textual e o código do site seguem a mesma licença.
        </p>
      </section>
    </>
  )
}
