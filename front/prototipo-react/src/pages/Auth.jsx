import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'
import { api } from '../api/mockApi'
import { Field } from '../components/ui'
import { Pessoais, Objetivo, Habilidades, Trajetoria, Preferencias } from '../components/ProfileForms'

export function Login() {
  const { setLogado, avisar } = useStore()
  const nav = useNavigate()
  const [modo, setModo] = useState('entrar')
  const enviar = (e) => {
    e.preventDefault()
    if (modo === 'recuperar') { avisar('No app real, um link de redefinição seria enviado'); return setModo('entrar') }
    setLogado(true)
    nav(modo === 'criar' ? '/cadastro' : '/')
  }
  return (
    <div className="login">
      <div className="login-hero">
        <div className="brand"><span className="radar big" aria-hidden="true" />APP VAGAS</div>
        <h1>Uma busca por dia, feita para o seu perfil.</h1>
        <p>Às 07:00 o Gemini procura vagas, bolsas e estágios, compara com o que você sabe e atualiza sua lista.</p>
      </div>
      <form className="card login-form" onSubmit={enviar}>
        <h2>{{ entrar: 'Entrar', criar: 'Criar conta', recuperar: 'Recuperar senha' }[modo]}</h2>
        {modo === 'criar' && <Field label="Nome"><input autoComplete="name" /></Field>}
        <Field label="E-mail"><input type="email" autoComplete="email" placeholder="voce@exemplo.com" /></Field>
        {modo !== 'recuperar' && <Field label="Senha"><input type="password" autoComplete="off" /></Field>}
        <button className="btn primary">{{ entrar: 'Entrar', criar: 'Criar conta', recuperar: 'Enviar link' }[modo]}</button>
        <p className="muted small">Protótipo: pode deixar tudo em branco.</p>
        <div className="row between">
          <button type="button" className="link" onClick={() => setModo(modo === 'criar' ? 'entrar' : 'criar')}>{modo === 'criar' ? 'Já tenho conta' : 'Criar conta'}</button>
          {modo !== 'recuperar' && <button type="button" className="link" onClick={() => setModo('recuperar')}>Esqueci a senha</button>}
        </div>
      </form>
    </div>
  )
}

const PASSOS = ['Você', 'Objetivo', 'Habilidades', 'Trajetória', 'Preferências']

export function Onboarding() {
  const s = useStore()
  const nav = useNavigate()
  const [n, setN] = useState(0)
  const [p, setP] = useState(s.perfil)
  const [pref, setPref] = useState(s.preferencias)
  const concluir = async () => {
    await s.run(api.salvarPerfil(p))
    await s.run(api.salvarPreferencias(pref), 'Perfil salvo')
    s.setLogado(true)
    nav('/')
  }
  const Passo = [Pessoais, Objetivo, Habilidades, Trajetoria][n]
  return (
    <div className="wizard">
      <ol className="steps">{PASSOS.map((t, i) => <li key={t} className={i === n ? 'now' : i < n ? 'done' : ''}><button type="button" onClick={() => setN(i)}>{i + 1}. {t}</button></li>)}</ol>
      <div className="card">
        {n < 4 ? <Passo p={p} set={setP} /> : <Preferencias v={pref} set={setPref} />}
      </div>
      <div className="row between">
        <button className="btn" disabled={n === 0} onClick={() => setN(n - 1)}>Voltar</button>
        {n < 4 ? <button className="btn primary" onClick={() => setN(n + 1)}>Continuar</button> : <button className="btn primary" onClick={concluir}>Concluir cadastro</button>}
      </div>
    </div>
  )
}
