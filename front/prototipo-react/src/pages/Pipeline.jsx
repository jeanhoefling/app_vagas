import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { api } from '../api/mockApi'
import { PageHead } from '../components/ui'
import { ETAPAS, data } from '../lib'

export default function Pipeline() {
  const { candidaturas, vagas, run } = useStore()
  return (
    <>
      <PageHead title="Candidaturas" sub="Mova cada vaga conforme o processo anda." />
      <div className="board">
        {ETAPAS.map((etapa, i) => {
          const itens = candidaturas.filter((c) => c.etapa === etapa)
          return (
            <section key={etapa} className="column">
              <h2>{etapa} <span className="muted">{itens.length}</span></h2>
              {itens.map((c) => {
                const v = vagas.find((x) => x.id === c.jobId)
                if (!v) return null
                const mover = (j) => run(api.salvarCandidatura(c.jobId, { etapa: ETAPAS[j] }), `Movida para ${ETAPAS[j]}`)
                return (
                  <article key={c.jobId} className="job">
                    <h3><Link to={`/vagas/${v.id}`}>{v.titulo}</Link></h3>
                    <p className="muted">{v.empresa}</p>
                    {c.notas && <p className="note">{c.notas}</p>}
                    <div className="row between">
                      <small className="muted">{data(c.atualizado)}</small>
                      <span className="row">
                        <button className="btn" disabled={i === 0} onClick={() => mover(i - 1)} aria-label="Etapa anterior">←</button>
                        <button className="btn" disabled={i === ETAPAS.length - 1} onClick={() => mover(i + 1)} aria-label="Próxima etapa">→</button>
                      </span>
                    </div>
                  </article>
                )
              })}
              {!itens.length && <p className="muted small">Vazio</p>}
            </section>
          )
        })}
      </div>
    </>
  )
}
