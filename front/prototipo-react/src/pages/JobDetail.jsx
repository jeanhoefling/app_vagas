import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { api } from '../api/mockApi'
import { Card, Fit, Field } from '../components/ui'
import { compatibilidade, prazoTexto, reais, data, ETAPAS } from '../lib'

export default function JobDetail() {
  const { id } = useParams()
  const { vagas, candidaturas, perfil, run, avisar } = useStore()
  const nav = useNavigate()
  const [ia, setIa] = useState(null)
  const vaga = vagas.find((v) => v.id === +id)
  useEffect(() => { setIa(null); if (vaga?.nova) run(api.atualizarVaga(vaga.id, { nova: false })) }, [id])
  if (!vaga) return <p className="empty">Vaga não encontrada. <Link to="/vagas">Voltar para a lista</Link></p>

  const c = candidaturas.find((x) => x.jobId === vaga.id)
  const { req, des } = compatibilidade(vaga, perfil)
  const faltam = [...req, ...des].filter((x) => !x.ok).map((x) => x.nome)
  const tenho = [...req, ...des].filter((x) => x.ok).map((x) => x.nome)

  // Textos de exemplo. No app real: POST /api/vagas/{id}/assistente
  const gerar = {
    'Rascunho de apresentação': `Olá! Sou ${perfil.nome}, estudante de ${perfil.curso} na ${perfil.instituicao}. Vi a vaga "${vaga.titulo}" e tenho experiência com ${tenho.join(', ') || 'desenvolvimento de software'}. Quero conversar sobre como posso contribuir.`,
    'Perguntas de entrevista': [...vaga.requisitos.map((r, i) => `${i + 1}. Conte um problema que você resolveu usando ${r}.`), `${vaga.requisitos.length + 1}. Por que esta vaga?`].join('\n'),
    'Plano de estudo': faltam.length ? faltam.map((f, i) => `Semana ${i + 1}: fundamentos de ${f} e um mini projeto para o GitHub.`).join('\n') : 'Você já cobre tudo que a vaga pede. Revise seus projetos para a entrevista.',
    'Ajustes no currículo': `Coloque em destaque: ${tenho.join(', ') || 'seus projetos'}.\n${faltam.length ? `Não declare ${faltam.join(', ')} sem ter praticado.` : 'Ligue cada requisito a um projeto concreto.'}`,
  }
  const copiar = () => navigator.clipboard.writeText(ia.texto).then(() => avisar('Texto copiado'), () => avisar('Selecione o texto para copiar'))
  const ocultar = (motivo) => run(api.atualizarVaga(vaga.id, { oculta: true, motivoOculta: motivo }), 'Vaga ocultada').then(() => nav('/vagas'))

  return (
    <>
      <button className="link" onClick={() => nav(-1)}>← Voltar</button>
      <header className="page-head">
        <div><h1>{vaga.titulo}</h1><p className="muted">{vaga.empresa} · {vaga.cidade} · publicada em {data(vaga.publicada)}</p></div>
        <div className="row">
          <button className="btn" aria-pressed={vaga.salva} onClick={() => run(api.atualizarVaga(vaga.id, { salva: !vaga.salva }))}>{vaga.salva ? '★ Salva' : '☆ Salvar'}</button>
          <a className="btn primary" href={vaga.url} target="_blank" rel="noreferrer">Ver anúncio original</a>
        </div>
      </header>
      <div className="cols">
        <div className="stack">
          <Card title="Sobre a vaga">
            <p>{vaga.descricao}</p>
            <dl className="facts">
              {[['Tipo', vaga.tipo], ['Modalidade', vaga.modalidade], ['Valor', `${reais(vaga.valor)}/mês`], ['Carga', `${vaga.carga}h/semana`], ['Prazo', `${data(vaga.prazo)} (${prazoTexto(vaga).toLowerCase()})`], ['Encontrada em', vaga.fonte]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </Card>
          <Card title="Por que essa compatibilidade">
            <Fit vaga={vaga} />
            {[['Requisitos', req], ['Desejáveis', des]].map(([t, l]) => (
              <div key={t}><h3>{t}</h3><div className="row">{l.map((r) => <span key={r.nome} className={`tag ${r.ok ? 'ok' : 'miss'}`}>{r.ok ? '✓' : '✗'} {r.nome}</span>)}</div></div>
            ))}
          </Card>
          <Card title="Pedir ajuda ao Gemini">
            <div className="row">{Object.keys(gerar).map((k) => <button key={k} className="chip" aria-pressed={ia?.tipo === k} onClick={() => setIa({ tipo: k, texto: gerar[k] })}>{k}</button>)}</div>
            {ia && <><pre className="ia">{ia.texto}</pre><div className="row between"><small className="muted">Texto de exemplo, sem chamada ao Gemini.</small><button className="btn" onClick={copiar}>Copiar</button></div></>}
          </Card>
        </div>
        <div className="stack">
          <Card title="Minha candidatura">
            <Field label="Etapa">
              <select value={c?.etapa || ''} onChange={(e) => run(api.salvarCandidatura(vaga.id, e.target.value ? { etapa: e.target.value } : null), 'Candidatura atualizada')}>
                <option value="">Não acompanhando</option>
                {ETAPAS.map((e) => <option key={e}>{e}</option>)}
              </select>
            </Field>
            {c && <Field label="Anotações"><textarea key={vaga.id} rows={5} defaultValue={c.notas} onBlur={(e) => run(api.salvarCandidatura(vaga.id, { notas: e.target.value }))} /></Field>}
          </Card>
          <Card title="Não tenho interesse">
            {vaga.oculta ? (
              <><p>Ocultada: {vaga.motivoOculta}.</p><button className="btn" onClick={() => run(api.atualizarVaga(vaga.id, { oculta: false, motivoOculta: null }), 'Vaga restaurada')}>Mostrar de novo</button></>
            ) : (
              <><p className="muted">O motivo entra no contexto das próximas buscas.</p>
                <div className="row">{['Não é minha área', 'Pede experiência demais', 'Local ou modalidade', 'Paga pouco', 'Link quebrado'].map((m) => <button key={m} className="chip" onClick={() => ocultar(m)}>{m}</button>)}</div></>
            )}
          </Card>
        </div>
      </div>
    </>
  )
}
