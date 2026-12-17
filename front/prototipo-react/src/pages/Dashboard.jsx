import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { api } from '../api/mockApi'
import { Card, PageHead, JobCard } from '../components/ui'
import { compatibilidade, dias, data, ETAPAS } from '../lib'

export function BuscarAgora() {
  const { run } = useStore()
  const [rodando, setRodando] = useState(false)
  const buscar = async () => { setRodando(true); await run(api.buscarAgora(), 'Busca concluída'); setRodando(false) }
  return <button className="btn primary" disabled={rodando} onClick={buscar}>{rodando ? 'Buscando…' : 'Buscar agora'}</button>
}

export default function Dashboard() {
  const { perfil, vagas, candidaturas, buscas, config } = useStore()
  const abertas = vagas.filter((v) => v.situacao === 'aberta' && !v.oculta)
  const fit = (v) => compatibilidade(v, perfil).total
  const novas = abertas.filter((v) => v.nova)
  const top = [...abertas].sort((a, b) => fit(b) - fit(a)).slice(0, 3)
  const prazos = abertas.filter((v) => dias(v.prazo) >= 0 && dias(v.prazo) <= 14).sort((a, b) => a.prazo.localeCompare(b.prazo))
  const completude = [perfil.links.github, perfil.links.linkedin, perfil.curriculo, perfil.habilidades.length >= 5, perfil.experiencias.length, perfil.idiomas.length]
  const pct = Math.round((completude.filter(Boolean).length / completude.length) * 100)
  const ultima = buscas[0]
  return (
    <>
      <PageHead title={`Olá, ${perfil.nome}`} sub={`Última busca: ${data(ultima.quando)} às ${ultima.quando.slice(11)} · ${config.buscaAtiva ? `próxima às ${config.horarioBusca}` : 'busca diária pausada'}`}>
        <BuscarAgora />
      </PageHead>
      <div className="stats">
        <Link to="/vagas?status=novas" className="stat"><b>{novas.length}</b><span>vagas novas</span></Link>
        <Link to="/vagas" className="stat"><b>{abertas.filter((v) => fit(v) >= config.matchMinimoAlerta).length}</b><span>com {config.matchMinimoAlerta}% ou mais</span></Link>
        <Link to="/vagas?status=salvas" className="stat"><b>{vagas.filter((v) => v.salva).length}</b><span>salvas</span></Link>
        <Link to="/candidaturas" className="stat"><b>{candidaturas.filter((c) => c.etapa !== 'Salva').length}</b><span>candidaturas</span></Link>
      </div>
      <div className="cols">
        <div className="stack">
          <h2>Combinam mais com você</h2>
          {top.map((v) => <JobCard key={v.id} vaga={v} />)}
          <Link to="/vagas">Ver todas as vagas</Link>
        </div>
        <div className="stack">
          <Card title="Prazos próximos">
            <ul className="list">
              {prazos.map((v) => <li key={v.id}><Link to={`/vagas/${v.id}`}>{v.titulo}</Link><span className={dias(v.prazo) <= 7 ? 'urgent' : 'muted'}>{data(v.prazo)}</span></li>)}
              {!prazos.length && <li className="muted">Nada vence nos próximos 14 dias.</li>}
            </ul>
          </Card>
          <Card title="Suas candidaturas" action={<Link to="/candidaturas">Abrir</Link>}>
            <ul className="list">{ETAPAS.map((e) => <li key={e}><span>{e}</span><b>{candidaturas.filter((c) => c.etapa === e).length}</b></li>)}</ul>
          </Card>
          <Card title={`Perfil ${pct}% completo`}>
            <progress max="100" value={pct} aria-label="Completude do perfil" />
            <p className="muted">GitHub, LinkedIn e currículo dão mais contexto para a busca.</p>
            <Link to="/perfil">Completar perfil</Link>
          </Card>
        </div>
      </div>
    </>
  )
}
