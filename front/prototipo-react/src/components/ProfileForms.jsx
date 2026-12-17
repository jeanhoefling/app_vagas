import { Field, Chips, TagInput } from './ui'

// Seções usadas tanto no cadastro (passo a passo) quanto na página Perfil.
export function Pessoais({ p, set }) {
  const i = (k, type = 'text') => <input type={type} value={p[k]} onChange={(e) => set({ ...p, [k]: e.target.value })} />
  return (
    <div className="grid2">
      <Field label="Nome">{i('nome')}</Field>
      <Field label="E-mail">{i('email', 'email')}</Field>
      <Field label="Cidade">{i('cidade')}</Field>
      <Field label="Título do perfil">{i('titulo')}</Field>
      <Field label="Curso">{i('curso')}</Field>
      <Field label="Instituição">{i('instituicao')}</Field>
      <Field label="Semestre atual">{i('semestre', 'number')}</Field>
      <Field label="Previsão de formatura">{i('formatura', 'month')}</Field>
    </div>
  )
}

export function Objetivo({ p, set }) {
  return (
    <div className="stack">
      <div><h3>O que você procura</h3><Chips options={['Bolsa de pesquisa', 'Estágio', 'Júnior', 'Freelance']} value={p.objetivos} onChange={(objetivos) => set({ ...p, objetivos })} /></div>
      <div><h3>Áreas de interesse</h3><Chips options={['Backend', 'Frontend', 'Mobile', 'Segurança da informação', 'Dados', 'IA', 'DevOps', 'Redes']} value={p.areas} onChange={(areas) => set({ ...p, areas })} /></div>
    </div>
  )
}

export function Habilidades({ p, set }) {
  const nomes = p.habilidades.map((h) => h.nome)
  const setNomes = (lista) => set({ ...p, habilidades: lista.map((n) => p.habilidades.find((h) => h.nome === n) || { nome: n, nivel: 1 }) })
  return (
    <div className="stack">
      <div>
        <h3>Habilidades</h3>
        <p className="muted">Mudar esta lista recalcula a compatibilidade de todas as vagas.</p>
        <TagInput value={nomes} onChange={setNomes} placeholder="Ex.: Docker, Spring, Redes" />
      </div>
      <div className="stack sm">
        {p.habilidades.map((h) => (
          <div className="skill" key={h.nome}>
            <span>{h.nome}</span>
            <select aria-label={`Nível em ${h.nome}`} value={h.nivel} onChange={(e) => set({ ...p, habilidades: p.habilidades.map((x) => (x.nome === h.nome ? { ...x, nivel: +e.target.value } : x)) })}>
              <option value={1}>Iniciante</option><option value={2}>Intermediário</option><option value={3}>Avançado</option>
            </select>
          </div>
        ))}
      </div>
      <div>
        <h3>Idiomas</h3>
        {p.idiomas.map((l, k) => (
          <div className="skill" key={k}>
            <input aria-label="Idioma" value={l.nome} onChange={(e) => set({ ...p, idiomas: p.idiomas.map((x, j) => (j === k ? { ...x, nome: e.target.value } : x)) })} />
            <select aria-label="Nível do idioma" value={l.nivel} onChange={(e) => set({ ...p, idiomas: p.idiomas.map((x, j) => (j === k ? { ...x, nivel: e.target.value } : x)) })}>
              {['Básico', 'Intermediário', 'Avançado', 'Fluente'].map((n) => <option key={n}>{n}</option>)}
            </select>
          </div>
        ))}
        <button type="button" className="btn" onClick={() => set({ ...p, idiomas: [...p.idiomas, { nome: '', nivel: 'Básico' }] })}>Adicionar idioma</button>
      </div>
    </div>
  )
}

export function Trajetoria({ p, set }) {
  const upd = (k, campo, val) => set({ ...p, experiencias: p.experiencias.map((x, j) => (j === k ? { ...x, [campo]: val } : x)) })
  return (
    <div className="stack">
      <h3>Experiências e projetos</h3>
      {p.experiencias.map((x, k) => (
        <fieldset key={k} className="exp">
          <div className="grid2">
            <Field label="Título"><input value={x.titulo} onChange={(e) => upd(k, 'titulo', e.target.value)} /></Field>
            <Field label="Onde"><input value={x.onde} onChange={(e) => upd(k, 'onde', e.target.value)} /></Field>
            <Field label="Período"><input value={x.periodo} onChange={(e) => upd(k, 'periodo', e.target.value)} /></Field>
          </div>
          <Field label="O que você fez"><textarea rows={2} value={x.descricao} onChange={(e) => upd(k, 'descricao', e.target.value)} /></Field>
          <button type="button" className="btn ghost" onClick={() => set({ ...p, experiencias: p.experiencias.filter((_, j) => j !== k) })}>Remover</button>
        </fieldset>
      ))}
      <button type="button" className="btn" onClick={() => set({ ...p, experiencias: [...p.experiencias, { titulo: '', onde: '', periodo: '', descricao: '' }] })}>Adicionar experiência ou projeto</button>
      <div className="grid2">
        {['github', 'linkedin', 'portfolio'].map((k) => (
          <Field key={k} label={{ github: 'GitHub', linkedin: 'LinkedIn', portfolio: 'Portfólio' }[k]}>
            <input type="url" placeholder="https://" value={p.links[k]} onChange={(e) => set({ ...p, links: { ...p.links, [k]: e.target.value } })} />
          </Field>
        ))}
        <Field label="Currículo (PDF)">
          <input type="file" accept=".pdf" onChange={(e) => set({ ...p, curriculo: e.target.files[0]?.name || null })} />
          {p.curriculo && <small className="muted">Selecionado: {p.curriculo}. No protótipo o arquivo não é enviado.</small>}
        </Field>
      </div>
    </div>
  )
}

export function Preferencias({ v, set }) {
  return (
    <div className="stack">
      <div><h3>Modalidades aceitas</h3><Chips options={['Remoto', 'Híbrido', 'Presencial']} value={v.modalidades} onChange={(modalidades) => set({ ...v, modalidades })} /></div>
      <div><h3>Cidades (para híbrido e presencial)</h3><TagInput value={v.cidades} onChange={(cidades) => set({ ...v, cidades })} placeholder="Cidade" /></div>
      <div className="grid2">
        <Field label="Valor mínimo por mês (R$)"><input type="number" step={100} value={v.valorMinimo} onChange={(e) => set({ ...v, valorMinimo: +e.target.value })} /></Field>
        <Field label="Carga máxima (horas por semana)"><input type="number" value={v.cargaMaxima} onChange={(e) => set({ ...v, cargaMaxima: +e.target.value })} /></Field>
      </div>
      <div><h3>Palavras que descartam uma vaga</h3><TagInput value={v.palavrasExcluidas} onChange={(palavrasExcluidas) => set({ ...v, palavrasExcluidas })} placeholder="Ex.: vendas" /></div>
      <div><h3>Empresas que você não quer ver</h3><TagInput value={v.empresasBloqueadas} onChange={(empresasBloqueadas) => set({ ...v, empresasBloqueadas })} placeholder="Nome da empresa" /></div>
    </div>
  )
}
