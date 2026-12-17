// "Backend de mentira". Cada função corresponde a um endpoint que você vai
// escrever no Spring. Quando o back existir, só este arquivo muda (fetch no
// lugar do localStorage); as telas continuam iguais.
import { emptyProfile, emptyPrefs, defaultSettings, seedJobs, seedApplications, seedRuns, seedNotifications, incomingJobs } from '../data/seed'

const KEY = 'app-vagas-demo-v1'
const fresh = () => structuredClone({
  perfil: emptyProfile, preferencias: emptyPrefs, config: defaultSettings, vagas: seedJobs,
  candidaturas: seedApplications, buscas: seedRuns, notificacoes: seedNotifications, filtrosSalvos: [
    { nome: 'Bolsas em Santa Maria', query: 'tipo=Bolsa&cidade=Santa+Maria' },
    { nome: 'Remotas de backend', query: 'modalidade=Remoto&q=backend' },
  ],
})

let db
try { db = JSON.parse(localStorage.getItem(KEY)) || fresh() } catch { db = fresh() }

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)) } catch { /* sem armazenamento */ } }
const reply = (data) => { save(); return Promise.resolve(structuredClone(data)) }

export const api = {
  // GET /api/me/estado  (no back real: vários GETs separados)
  carregar: () => reply(db),
  // PUT /api/me/perfil
  salvarPerfil: (perfil) => { db.perfil = perfil; return reply(db) },
  // PUT /api/me/preferencias
  salvarPreferencias: (p) => { db.preferencias = p; return reply(db) },
  // PUT /api/me/configuracoes
  salvarConfig: (c) => { db.config = c; return reply(db) },
  // PATCH /api/vagas/{id}   { salva, oculta, motivoOculta, nova }
  atualizarVaga: (id, patch) => { db.vagas = db.vagas.map((j) => (j.id === id ? { ...j, ...patch } : j)); return reply(db) },
  // PUT /api/candidaturas/{vagaId}   { etapa, notas }   |   DELETE quando etapa = null
  salvarCandidatura: (jobId, patch) => {
    const atual = db.candidaturas.find((c) => c.jobId === jobId)
    db.candidaturas = db.candidaturas.filter((c) => c.jobId !== jobId)
    if (patch) db.candidaturas.push({ etapa: 'Salva', notas: '', ...atual, ...patch, jobId, atualizado: '2026-12-16' })
    return reply(db)
  },
  // POST /api/filtros  |  DELETE /api/filtros/{nome}
  salvarFiltros: (lista) => { db.filtrosSalvos = lista; return reply(db) },
  // PATCH /api/notificacoes/lidas
  lerNotificacoes: () => { db.notificacoes = db.notificacoes.map((n) => ({ ...n, lida: true })); return reply(db) },
  // POST /api/buscas   (no back real o @Scheduled chama o mesmo serviço)
  buscarAgora: () => {
    const novas = incomingJobs.filter((n) => !db.vagas.some((j) => j.id === n.id)).map((j) => ({ ...j, nova: true }))
    db.vagas = [...novas, ...db.vagas]
    const id = Math.max(0, ...db.buscas.map((b) => b.id)) + 1
    db.buscas = [{ id, quando: '2026-12-16 ' + new Date().toTimeString().slice(0, 5), status: 'ok', novas: novas.length, atualizadas: 4, encerradas: 0, duracao: 33, obs: 'Execução manual' }, ...db.buscas]
    if (novas.length) db.notificacoes = [{ id: Date.now(), tipo: 'novas', texto: `${novas.length} vagas novas na busca manual.`, link: '/vagas?status=novas', quando: '2026-12-16', lida: false }, ...db.notificacoes]
    return new Promise((r) => setTimeout(() => r(reply(db)), 1400))
  },
  // DELETE /api/demo  (só existe no protótipo)
  restaurar: () => { db = fresh(); return reply(db) },
}
