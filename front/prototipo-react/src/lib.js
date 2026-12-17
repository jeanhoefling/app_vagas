export const HOJE = new Date('2026-12-16T12:00:00')
export const dias = (iso) => Math.round((new Date(iso + 'T12:00:00') - HOJE) / 864e5)
export const data = (iso) => new Date(iso.slice(0, 10) + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
export const reais = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })
export const prazoTexto = (j) => {
  if (j.situacao === 'encerrada') return 'Encerrada'
  const d = dias(j.prazo)
  return d < 0 ? 'Prazo vencido' : d === 0 ? 'Encerra hoje' : d === 1 ? 'Encerra amanhã' : `Encerra em ${d} dias`
}
export const ETAPAS = ['Salva', 'Candidatado', 'Entrevista', 'Oferta', 'Recusado']

// Compatibilidade: 80% requisitos + 20% desejáveis. No back real pode vir
// calculada pelo serviço (ou pelo Gemini) junto com a vaga.
export function compatibilidade(vaga, perfil) {
  const tem = new Set(perfil.habilidades.map((h) => h.nome.toLowerCase()))
  perfil.idiomas.forEach((i) => tem.add(i.nome.toLowerCase()))
  const marca = (lista) => lista.map((nome) => ({ nome, ok: tem.has(nome.toLowerCase()) }))
  const req = marca(vaga.requisitos)
  const des = marca(vaga.desejaveis)
  const frac = (l) => (l.length ? l.filter((x) => x.ok).length / l.length : 1)
  return { total: Math.round(frac(req) * 80 + frac(des) * 20), req, des }
}
