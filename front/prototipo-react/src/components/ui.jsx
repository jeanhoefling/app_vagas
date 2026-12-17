import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { api } from '../api/mockApi'
import { compatibilidade, prazoTexto, reais, dias } from '../lib'

export const Card = ({ title, action, children, className = '' }) => (
  <section className={`card ${className}`}>
    {(title || action) && <header className="card-head"><h2>{title}</h2>{action}</header>}
    {children}
  </section>
)

export const PageHead = ({ title, sub, children }) => (
  <header className="page-head">
    <div><h1>{title}</h1>{sub && <p className="muted">{sub}</p>}</div>
    <div className="row">{children}</div>
  </header>
)

export const Field = ({ label, children }) => <label className="field"><span>{label}</span>{children}</label>

export const Chips = ({ options, value, onChange }) => (
  <div className="row">
    {options.map((o) => (
      <button type="button" key={o} className="chip" aria-pressed={value.includes(o)}
        onClick={() => onChange(value.includes(o) ? value.filter((x) => x !== o) : [...value, o])}>{o}</button>
    ))}
  </div>
)

export const Toggle = ({ label, checked, onChange }) => (
  <label className="toggle"><input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} /><span>{label}</span></label>
)

export function TagInput({ value, onChange, placeholder }) {
  const [t, setT] = useState('')
  const add = () => { const s = t.trim(); if (s && !value.includes(s)) onChange([...value, s]); setT('') }
  return (
    <div className="stack sm">
      <div className="row">
        {value.map((x) => <button type="button" key={x} className="chip on" onClick={() => onChange(value.filter((y) => y !== x))} aria-label={`Remover ${x}`}>{x} ×</button>)}
      </div>
      <div className="inline">
        <input value={t} placeholder={placeholder} onChange={(e) => setT(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), add())} />
        <button type="button" className="btn" onClick={add}>Adicionar</button>
      </div>
    </div>
  )
}

// Um segmento por requisito: cheio = você tem, vazado = falta.
export function Fit({ vaga }) {
  const { perfil } = useStore()
  const { total, req, des } = compatibilidade(vaga, perfil)
  return (
    <div className="fit" title={[...req, ...des].map((r) => `${r.ok ? '✓' : '✗'} ${r.nome}`).join('  ')}>
      <div className="fit-bar" aria-hidden="true">
        {req.map((r) => <i key={r.nome} className={r.ok ? 'ok' : ''} />)}
        {des.map((r) => <i key={r.nome} className={`extra ${r.ok ? 'ok' : ''}`} />)}
      </div>
      <b>{total}%</b><span className="muted">{req.filter((r) => r.ok).length} de {req.length} requisitos</span>
    </div>
  )
}

export function JobCard({ vaga }) {
  const { run } = useStore()
  const urgente = vaga.situacao === 'aberta' && dias(vaga.prazo) >= 0 && dias(vaga.prazo) <= 7
  return (
    <article className={`job ${vaga.situacao === 'encerrada' ? 'closed' : ''}`}>
      <div className="job-top">
        <div>
          <h3><Link to={`/vagas/${vaga.id}`}>{vaga.titulo}</Link> {vaga.nova && <span className="badge new">Nova</span>}</h3>
          <p className="muted">{vaga.empresa} · {vaga.cidade}</p>
        </div>
        <button className="btn ghost" aria-pressed={vaga.salva} onClick={() => run(api.atualizarVaga(vaga.id, { salva: !vaga.salva }), vaga.salva ? 'Removida das salvas' : 'Vaga salva')}>
          {vaga.salva ? '★ Salva' : '☆ Salvar'}
        </button>
      </div>
      <Fit vaga={vaga} />
      <div className="meta">
        <span>{vaga.tipo}</span><span>{vaga.modalidade}</span><span>{reais(vaga.valor)}/mês</span><span>{vaga.carga}h/sem</span>
        <span className={urgente ? 'urgent' : ''}>{prazoTexto(vaga)}</span>
      </div>
    </article>
  )
}
