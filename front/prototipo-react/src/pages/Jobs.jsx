import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useStore } from '../store'
import { api } from '../api/mockApi'
import { PageHead, JobCard, Field, Toggle } from '../components/ui'
import { compatibilidade, dias } from '../lib'

// Os filtros ficam na URL: no back viram query params de GET /api/vagas.
export default function Jobs() {
  const { vagas, perfil, preferencias: pref, filtrosSalvos, run } = useStore()
  const [sp, setSp] = useSearchParams()
  const [abrir, setAbrir] = useState(false)
  const [nome, setNome] = useState('')
  const g = (k, d = '') => sp.get(k) ?? d
  const set = (k, val) => { const n = new URLSearchParams(sp); val ? n.set(k, val) : n.delete(k); setSp(n, { replace: true }) }
  const status = g('status', 'abertas')
  const fit = (v) => compatibilidade(v, perfil).total

  const respeitaPrefs = (v) =>
    pref.modalidades.includes(v.modalidade) && v.valor >= pref.valorMinimo && v.carga <= pref.cargaMaxima &&
    (v.modalidade === 'Remoto' || pref.cidades.includes(v.cidade)) &&
    !pref.empresasBloqueadas.some((e) => e.toLowerCase() === v.empresa.toLowerCase()) &&
    !pref.palavrasExcluidas.some((p) => `${v.titulo} ${v.descricao}`.toLowerCase().includes(p.toLowerCase()))

  const q = g('q').toLowerCase()
  const lista = vagas
    .filter((v) => ({ abertas: v.situacao === 'aberta' && !v.oculta, novas: v.nova && !v.oculta, salvas: v.salva, encerradas: v.situacao === 'encerrada', ocultas: v.oculta })[status])
    .filter((v) => !q || `${v.titulo} ${v.empresa} ${v.descricao} ${v.requisitos.join(' ')} ${v.desejaveis.join(' ')}`.toLowerCase().includes(q))
    .filter((v) => ['tipo', 'modalidade', 'cidade'].every((k) => !g(k) || v[k] === g(k)))
    .filter((v) => v.valor >= +g('valor', 0) && fit(v) >= +g('match', 0))
    .filter((v) => !g('prazo') || (dias(v.prazo) >= 0 && dias(v.prazo) <= +g('prazo')))
    .filter((v) => !g('prefs') || respeitaPrefs(v))
    .sort({
      match: (a, b) => fit(b) - fit(a),
      recentes: (a, b) => b.publicada.localeCompare(a.publicada),
      prazo: (a, b) => a.prazo.localeCompare(b.prazo),
      valor: (a, b) => b.valor - a.valor,
    }[g('ordem', 'match')])

  const sel = (k, label, opts) => (
    <Field label={label}>
      <select value={g(k)} onChange={(e) => set(k, e.target.value)}>
        <option value="">Todos</option>
        {opts.map((o) => { const [val, txt] = Array.isArray(o) ? o : [o, o]; return <option key={val} value={val}>{txt}</option> })}
      </select>
    </Field>
  )

  return (
    <>
      <PageHead title="Vagas" sub={`${lista.length} ${lista.length === 1 ? 'resultado' : 'resultados'}`} />
      <div className="tabs" role="group" aria-label="Situação">
        {['abertas', 'novas', 'salvas', 'encerradas', 'ocultas'].map((s) => <button key={s} aria-pressed={status === s} onClick={() => set('status', s)}>{s[0].toUpperCase() + s.slice(1)}</button>)}
      </div>
      <div className="inline">
        <input type="search" aria-label="Buscar" placeholder="Cargo, empresa ou tecnologia" value={g('q')} onChange={(e) => set('q', e.target.value)} />
        <select aria-label="Ordenar" value={g('ordem', 'match')} onChange={(e) => set('ordem', e.target.value)}>
          <option value="match">Mais compatíveis</option><option value="recentes">Mais recentes</option><option value="prazo">Prazo mais curto</option><option value="valor">Maior valor</option>
        </select>
        <button className="btn" aria-expanded={abrir} onClick={() => setAbrir(!abrir)}>Filtros</button>
      </div>
      <div className="row">
        {filtrosSalvos.map((f) => (
          <span className="saved" key={f.nome}>
            <button className="chip" onClick={() => setSp(new URLSearchParams(f.query))}>{f.nome}</button>
            <button className="chip x" aria-label={`Excluir filtro ${f.nome}`} onClick={() => run(api.salvarFiltros(filtrosSalvos.filter((x) => x !== f)), 'Filtro excluído')}>×</button>
          </span>
        ))}
        {sp.toString() && <button className="link" onClick={() => setSp({})}>Limpar filtros</button>}
      </div>
      {abrir && (
        <div className="card stack">
          <div className="grid3">
            {sel('tipo', 'Tipo', ['Bolsa', 'Estágio', 'Júnior'])}
            {sel('modalidade', 'Modalidade', ['Remoto', 'Híbrido', 'Presencial'])}
            {sel('cidade', 'Local', [...new Set(vagas.map((v) => v.cidade))])}
            {sel('valor', 'Valor mínimo', [['800', 'R$ 800'], ['1500', 'R$ 1.500'], ['3000', 'R$ 3.000']])}
            {sel('match', 'Compatibilidade mínima', [['50', '50%'], ['70', '70%'], ['85', '85%']])}
            {sel('prazo', 'Encerra em até', [['7', '7 dias'], ['15', '15 dias'], ['30', '30 dias']])}
          </div>
          <Toggle label="Só o que respeita minhas preferências" checked={!!g('prefs')} onChange={(c) => set('prefs', c ? '1' : '')} />
          <div className="inline">
            <input aria-label="Nome do filtro" placeholder="Dê um nome para salvar esta combinação" value={nome} onChange={(e) => setNome(e.target.value)} />
            <button className="btn" disabled={!nome.trim() || !sp.toString()} onClick={() => { run(api.salvarFiltros([...filtrosSalvos.filter((f) => f.nome !== nome.trim()), { nome: nome.trim(), query: sp.toString() }]), 'Filtro salvo'); setNome('') }}>Salvar filtro</button>
          </div>
        </div>
      )}
      <div className="joblist">
        {lista.map((v) => <JobCard key={v.id} vaga={v} />)}
      </div>
      {!lista.length && <p className="empty">Nenhuma vaga com esses filtros. Limpe os filtros ou rode uma busca.</p>}
    </>
  )
}
