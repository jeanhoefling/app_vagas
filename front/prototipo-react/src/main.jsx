import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { StoreProvider } from './store'
import Layout from './components/Layout'
import { Login, Onboarding } from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Jobs from './pages/Jobs'
import JobDetail from './pages/JobDetail'
import Pipeline from './pages/Pipeline'
import Insights from './pages/Insights'
import { Runs, Notifications, Profile, Settings } from './pages/Misc'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <HashRouter>
    <StoreProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Onboarding />} />
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="vagas" element={<Jobs />} />
          <Route path="vagas/:id" element={<JobDetail />} />
          <Route path="candidaturas" element={<Pipeline />} />
          <Route path="mercado" element={<Insights />} />
          <Route path="buscas" element={<Runs />} />
          <Route path="notificacoes" element={<Notifications />} />
          <Route path="perfil" element={<Profile />} />
          <Route path="configuracoes" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </StoreProvider>
  </HashRouter>,
)
