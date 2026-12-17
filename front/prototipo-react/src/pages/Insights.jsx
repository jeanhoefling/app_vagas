import { useStore } from '../store'
import { api } from '../api/mockApi'
import { Card, PageHead } from '../components/ui'
import { reais } from '../lib'

export default function Insights() {
  const { vagas, perfil, run } = useStore()
  const tenho = new Set(perfil.habilidades.map((h) => h.nome.toLowerCase()).concat(perfil.idiomas.map((i) => i.nome.toLowerCase())))
  const cont = {}
  vagas.forEach((v) => [...v.requisitos, ...v.desejaveis].forEach((s) => { cont[s] = (cont[s] || 0) + 1 }))
  const ranking = Object.entries(cont).sort((a, b) => b[1] - a[1]).slice(0, 12)
  const max = ranking[0]?.[1] || 1
  const lacunas = ranking.filter(([s]) => !tenho.has(s.toLowerCase())).slice(0, 4)
  const tipos = ['Bolsa', 'Estágio', 'Júnior'].map((t) => {
    const l = vagas.filter((v) => v.tipo === t)
    return [t, l.length, l.length ? Math.round(l.reduce((s, v) => s + v.valor, 0) / l.length) : 0]
  })
  const estudar = (nome) => run(api.salvarPerfil({ ...perfil, habilidades: [...perfil.habilidades, { nome, nivel: 1 }] }), `${nome} adicionada ao perfil`)
  return (
    <>
      <PageHead title="Mercado" sub={`O que as ${vagas.length} vagas já encontradas pedem.`} />
      <div className="cols">
        <Card title="Tecnologias mais pedidas">
          <div className="legend"><span><i className="sw have" />No seu perfil</span><span><i className="sw gap" />Falta</span></div>
          <ul className="bars">
            {ranking.map(([s, n]) => {
              const ok = tenho.has(s.toLowerCase())
              return (
                <li key={s} title={`${s}: ${n} ${n === 1 ? 'vaga' : 'vagas'} · ${ok ? 'no seu perfil' : 'falta'}`}>
                  <span>{s}</span>
                  <span className="track"><i className={ok ? 'have' : 'gap'} style={{ width: `${(n / max) * 100}%` }} /></span>
                  <b>{n}</b>
                </li>
              )
            })}
          </ul>
        </Card>
        <div className="stack">
          <Card title="O que estudar primeiro">
            <ul className="list">
              {lacunas.map(([s, n]) => <li key={s}><span><b>{s}</b><br /><small className="muted">aparece em {n} {n === 1 ? 'vaga' : 'vagas'}</small></span><button className="btn" onClick={() => estudar(s)}>Já sei isso</button></li>)}
              {!lacunas.length && <li className="muted">Nenhuma lacuna entre as mais pedidas.</li>}
            </ul>
          </Card>
          <Card title="Valor médio por tipo">
            <table><thead><tr><th>Tipo</th><th>Vagas</th><th>Média/mês</th></tr></thead>
              <tbody>{tipos.map(([t, n, m]) => <tr key={t}><td>{t}</td><td>{n}</td><td>{n ? reais(m) : '–'}</td></tr>)}</tbody>
            </table>
          </Card>
        </div>
      </div>
    </>
  )
}
