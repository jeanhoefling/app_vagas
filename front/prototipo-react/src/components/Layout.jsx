import { NavLink, Outlet, useLocation, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useStore } from '../store'

const NAV = [
  ['/', 'Início'], ['/vagas', 'Vagas'], ['/candidaturas', 'Candidaturas'], ['/mercado', 'Mercado'],
  ['/buscas', 'Buscas'], ['/notificacoes', 'Avisos'], ['/perfil', 'Perfil'], ['/configuracoes', 'Ajustes'],
]

export default function Layout() {
  const { logado, setLogado, notificacoes, perfil } = useStore()
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  if (!logado) return <Navigate to="/login" replace />
  const naoLidas = notificacoes.filter((n) => !n.lida).length
  return (
    <div className="shell">
      <aside className="side">
        <div className="brand"><span className="radar" aria-hidden="true" />APP VAGAS</div>
        <nav aria-label="Principal">
          {NAV.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}>
              {label}{to === '/notificacoes' && naoLidas > 0 && <span className="count">{naoLidas}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="who">
          <span>{perfil.nome}</span>
          <button className="btn ghost" onClick={() => setLogado(false)}>Sair</button>
        </div>
      </aside>
      <main><Outlet /></main>
    </div>
  )
}
