import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'
import { api } from '../api/mockApi'
import { Card, PageHead, Field, Toggle } from '../components/ui'
import { Pessoais, Objetivo, Habilidades, Trajetoria, Preferencias } from '../components/ProfileForms'
import { BuscarAgora } from './Dashboard'
import { data } from '../lib'

export function Runs() {
  const { buscas, perfil, preferencias, vagas, config } = useStore()
  const contexto = {
    instrucoes: 'Buscar na web vagas, bolsas e estágios para o perfil abaixo. Atualizar o estado das vagas já listadas. Responder somente no JSON do esquema combinado, sempre com o link da fonte.',
    perfil: { curso: perfil.curso, semestre: perfil.semestre, cidade: perfil.cidade, objetivos: perfil.objetivos, areas: perfil.areas, habilidades: perfil.habilidades },
    preferencias,
    vagasAtuais: vagas.filter((v) => v.situacao === 'aberta').map(({ id, titulo, empresa, url }) => ({ id, titulo, empresa, url })),
    descartadas: vagas.filter((v) => v.oculta).map((v) => ({ titulo: v.titulo, motivo: v.motivoOculta })),
  }
  return (
    <>
      <PageHead title="Buscas" sub={config.buscaAtiva ? `Roda todo dia às ${config.horarioBusca}.` : 'A busca diária está pausada.'}><BuscarAgora /></PageHead>
      <Card title="Histórico">
        <div className="scroll">
          <table>
            <thead><tr><th>Quando</th><th>Resultado</th><th>Novas</th><th>Atualizadas</th><th>Encerradas</th><th>Duração</th></tr></thead>
            <tbody>
              {buscas.map((b) => (
                <tr key={b.id}>
                  <td>{data(b.quando)} {b.quando.slice(11)}</td>
                  <td><span className={`tag ${b.status === 'ok' ? 'ok' : 'miss'}`}>{b.status === 'ok' ? '✓ Concluída' : '✗ Falhou'}</span>{b.obs && <div className="muted small">{b.obs}</div>}</td>
                  <td>{b.novas}</td><td>{b.atualizadas}</td><td>{b.encerradas}</td><td>{b.duracao}s</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Card title="O que será enviado ao Gemini">
        <p className="muted">Instruções, seu perfil e o estado atual das vagas. E-mail, nome e links ficam de fora porque a busca não precisa deles.</p>
        <details><summary>Ver contexto</summary><pre className="ia">{JSON.stringify(contexto, null, 2)}</pre></details>
      </Card>
    </>
  )
}

export function Notifications() {
  const { notificacoes, run } = useStore()
  return (
    <>
      <PageHead title="Avisos"><button className="btn" onClick={() => run(api.lerNotificacoes(), 'Avisos marcados como lidos')}>Marcar todos como lidos</button></PageHead>
      <Card>
        <ul className="list">
          {notificacoes.map((n) => <li key={n.id}><Link to={n.link} className={n.lida ? 'read' : 'unread'}>{!n.lida && <span className="dot" aria-label="não lido" />}{n.texto}</Link><span className="muted">{data(n.quando)}</span></li>)}
        </ul>
      </Card>
    </>
  )
}

export function Profile() {
  const s = useStore()
  const [p, setP] = useState(s.perfil)
  const [pref, setPref] = useState(s.preferencias)
  const [aba, setAba] = useState('Dados')
  const abas = { Dados: Pessoais, Objetivo, Habilidades, Trajetória: Trajetoria }
  const Aba = abas[aba]
  const mudou = JSON.stringify(p) !== JSON.stringify(s.perfil) || JSON.stringify(pref) !== JSON.stringify(s.preferencias)
  const salvar = async () => { await s.run(api.salvarPerfil(p)); await s.run(api.salvarPreferencias(pref), 'Perfil salvo') }
  return (
    <>
      <PageHead title="Perfil" sub="É com isso que a busca trabalha."><Link to="/cadastro" className="btn">Refazer passo a passo</Link><button className="btn primary" disabled={!mudou} onClick={salvar}>Salvar alterações</button></PageHead>
      <div className="tabs" role="group" aria-label="Seção do perfil">{[...Object.keys(abas), 'Preferências'].map((a) => <button key={a} aria-pressed={aba === a} onClick={() => setAba(a)}>{a}</button>)}</div>
      <Card>{Aba ? <Aba p={p} set={setP} /> : <Preferencias v={pref} set={setPref} />}</Card>
    </>
  )
}

export function Settings() {
  const s = useStore()
  const c = s.config
  const set = (k, v) => s.run(api.salvarConfig({ ...c, [k]: v }))
  const exportar = () => navigator.clipboard.writeText(JSON.stringify({ perfil: s.perfil, preferencias: s.preferencias, vagas: s.vagas, candidaturas: s.candidaturas }, null, 2)).then(() => s.avisar('JSON copiado'), () => s.avisar('Não foi possível copiar neste navegador'))
  return (
    <>
      <PageHead title="Ajustes" />
      <div className="cols even">
        <Card title="Busca diária">
          <Toggle label="Buscar todos os dias" checked={c.buscaAtiva} onChange={(v) => set('buscaAtiva', v)} />
          <Field label="Horário"><input type="time" defaultValue={c.horarioBusca} onBlur={(e) => e.target.value && set('horarioBusca', e.target.value)} /></Field>
          <Field label={`Avisar a partir de ${c.matchMinimoAlerta}% de compatibilidade`}><input type="range" min="0" max="100" step="5" value={c.matchMinimoAlerta} onChange={(e) => set('matchMinimoAlerta', +e.target.value)} /></Field>
        </Card>
        <Card title="Avisos">
          <Toggle label="Vagas novas" checked={c.avisarNovas} onChange={(v) => set('avisarNovas', v)} />
          <Toggle label="Prazos perto do fim" checked={c.avisarPrazos} onChange={(v) => set('avisarPrazos', v)} />
          <Toggle label="Resumo semanal por e-mail" checked={c.resumoSemanal} onChange={(v) => set('resumoSemanal', v)} />
        </Card>
        <Card title="Aparência">
          <Field label="Tema"><select value={c.tema} onChange={(e) => { if (e.target.value === 'sistema') delete document.documentElement.dataset.theme; set('tema', e.target.value) }}><option value="sistema">Do sistema</option><option value="claro">Claro</option><option value="escuro">Escuro</option></select></Field>
        </Card>
        <Card title="Conta e dados">
          <p className="muted">A chave do Gemini fica só no servidor, em variável de ambiente. Nenhuma tela pede ou mostra a chave.</p>
          <div className="row">
            <button className="btn" onClick={exportar}>Copiar meus dados (JSON)</button>
            <button className="btn" onClick={() => s.run(api.restaurar(), 'Dados de exemplo restaurados')}>Restaurar exemplo</button>
          </div>
        </Card>
      </div>
    </>
  )
}
