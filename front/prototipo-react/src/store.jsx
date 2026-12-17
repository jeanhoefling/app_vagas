import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { api } from './api/mockApi'

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)

export function StoreProvider({ children }) {
  const [state, setState] = useState(null)
  const [logado, setLogado] = useState(false)
  const [toast, setToast] = useState('')
  const timer = useRef()

  useEffect(() => { api.carregar().then(setState) }, [])
  useEffect(() => {
    const tema = state?.config.tema
    const root = document.documentElement
    if (tema === 'claro') root.dataset.theme = 'light'
    if (tema === 'escuro') root.dataset.theme = 'dark'
  }, [state?.config.tema])

  const avisar = (msg) => {
    clearTimeout(timer.current)
    setToast(msg)
    timer.current = setTimeout(() => setToast(''), 2600)
  }
  // Executa uma chamada da API e atualiza a tela com o resultado.
  const run = async (chamada, msg) => {
    setState(await chamada)
    if (msg) avisar(msg)
  }

  if (!state) return <p className="loading">Carregando…</p>
  return (
    <Ctx.Provider value={{ ...state, logado, setLogado, run, avisar }}>
      {children}
      <div className="toast" role="status" aria-live="polite" hidden={!toast}>{toast}</div>
    </Ctx.Provider>
  )
}
