// Dados FICTÍCIOS. Cada objeto daqui é um candidato a tabela no PostgreSQL.

export const emptyProfile = {
  nome: 'Jean', email: 'jean@exemplo.com', cidade: 'Santa Maria, RS',
  curso: 'Ciência da Computação', instituicao: 'UFSM', semestre: 4, formatura: '2028-12',
  titulo: 'Estudante de CC com foco em backend e segurança',
  objetivos: ['Bolsa de pesquisa', 'Estágio'],
  areas: ['Backend', 'Segurança da informação'],
  habilidades: [
    { nome: 'Java', nivel: 2 }, { nome: 'Python', nivel: 3 }, { nome: 'PostgreSQL', nivel: 2 },
    { nome: 'Git', nivel: 3 }, { nome: 'Linux', nivel: 2 }, { nome: 'React', nivel: 2 },
  ],
  idiomas: [{ nome: 'Inglês', nivel: 'Intermediário' }],
  experiencias: [{ titulo: 'Desenvolvimento web freelance', onde: 'Autônomo', periodo: '2025 – atual', descricao: 'Sites e sistemas para clientes.' }],
  links: { github: '', linkedin: '', portfolio: '' },
  curriculo: null,
}

export const emptyPrefs = {
  modalidades: ['Remoto', 'Híbrido', 'Presencial'],
  cidades: ['Santa Maria', 'Porto Alegre'],
  valorMinimo: 800, cargaMaxima: 30,
  palavrasExcluidas: ['suporte técnico'],
  empresasBloqueadas: [],
}

export const defaultSettings = {
  horarioBusca: '07:00', buscaAtiva: true, matchMinimoAlerta: 70,
  avisarNovas: true, avisarPrazos: true, resumoSemanal: false, tema: 'sistema',
}

const v = (id, titulo, empresa, tipo, modalidade, cidade, valor, carga, publicada, prazo, req, extra, fonte, descricao) => ({
  id, titulo, empresa, tipo, modalidade, cidade, valor, carga, publicada, prazo,
  requisitos: req, desejaveis: extra, fonte, descricao,
  url: `https://example.com/vagas/${id}`,
  situacao: 'aberta', nova: false, salva: false, oculta: false, motivoOculta: null,
})

export const seedJobs = [
  { ...v(1, 'Bolsista de desenvolvimento backend', 'Laboratório Exemplo (UFSM)', 'Bolsa', 'Presencial', 'Santa Maria', 900, 20, '2026-12-16', '2026-12-22',
    ['Java', 'Spring', 'PostgreSQL', 'Git'], ['Angular', 'Flutter'], 'Mural do curso',
    'Atuar em sistemas web do laboratório: APIs REST em Java com Spring, banco PostgreSQL e revisão de código em equipe.'), nova: true, salva: true },
  { ...v(2, 'Estágio em segurança da informação', 'Coxilha Sec', 'Estágio', 'Híbrido', 'Porto Alegre', 1600, 30, '2026-12-16', '2027-01-08',
    ['Linux', 'Redes', 'Python'], ['OWASP', 'Docker'], 'Portal de carreiras',
    'Apoiar análise de vulnerabilidades, automação de relatórios em Python e monitoramento de alertas.'), nova: true },
  { ...v(3, 'Estágio backend Java', 'Pampa Sistemas', 'Estágio', 'Remoto', 'Brasil', 1800, 30, '2026-12-15', '2026-12-30',
    ['Java', 'Spring', 'REST', 'PostgreSQL'], ['Docker', 'JUnit'], 'Site da empresa',
    'Desenvolver e testar endpoints de um sistema de gestão. Há mentoria semanal.'), nova: true },
  v(4, 'Desenvolvedor(a) júnior Python', 'Minuano Dados', 'Júnior', 'Remoto', 'Brasil', 3800, 40, '2026-12-12', '2027-01-15',
    ['Python', 'PostgreSQL', 'Git', 'Docker'], ['AWS'], 'Portal de vagas',
    'Manter pipelines de dados e APIs internas.'),
  v(5, 'Bolsa de iniciação científica em redes', 'Grupo de Redes Exemplo', 'Bolsa', 'Presencial', 'Santa Maria', 700, 20, '2026-12-10', '2026-12-19',
    ['Python', 'Redes', 'Linux'], ['Inglês'], 'Edital',
    'Pesquisa em detecção de anomalias em tráfego de rede.'),
  v(6, 'Estágio em desenvolvimento web', 'Erva Mate Digital', 'Estágio', 'Híbrido', 'Santa Maria', 1200, 30, '2026-12-09', '2026-12-28',
    ['React', 'JavaScript', 'Git'], ['Angular'], 'Indicação em grupo',
    'Criar telas e integrar com APIs em projetos de clientes.'),
  v(7, 'Estágio em aplicativos móveis', 'Quero-Quero Apps', 'Estágio', 'Remoto', 'Brasil', 1500, 30, '2026-12-08', '2027-01-05',
    ['Flutter', 'Dart', 'REST', 'Git'], ['Firebase'], 'Portal de vagas',
    'Evoluir um app Flutter já publicado.'),
  { ...v(8, 'Trainee em DevSecOps', 'Guaíba Cloud', 'Júnior', 'Híbrido', 'Porto Alegre', 4200, 40, '2026-11-27', '2026-12-14',
    ['Linux', 'Docker', 'CI/CD', 'Python'], ['Kubernetes'], 'Portal de carreiras',
    'Integrar verificações de segurança à esteira de entrega.'), situacao: 'encerrada' },
]

export const seedApplications = [
  { jobId: 1, etapa: 'Salva', notas: 'Conferir documentos pedidos no edital.', atualizado: '2026-12-16' },
  { jobId: 6, etapa: 'Candidatado', notas: 'Currículo enviado.', atualizado: '2026-12-11' },
  { jobId: 5, etapa: 'Entrevista', notas: 'Conversa marcada para sexta, 10h.', atualizado: '2026-12-14' },
]

export const seedRuns = [
  { id: 14, quando: '2026-12-16 07:00', status: 'ok', novas: 3, atualizadas: 5, encerradas: 0, duracao: 48, obs: '' },
  { id: 13, quando: '2026-12-15 07:00', status: 'ok', novas: 1, atualizadas: 4, encerradas: 1, duracao: 41, obs: '' },
  { id: 12, quando: '2026-12-14 07:00', status: 'erro', novas: 0, atualizadas: 0, encerradas: 0, duracao: 12, obs: 'Limite de requisições da API do Gemini. Nova tentativa na próxima execução.' },
  { id: 11, quando: '2026-12-13 07:00', status: 'ok', novas: 0, atualizadas: 3, encerradas: 0, duracao: 37, obs: '' },
]

export const seedNotifications = [
  { id: 1, tipo: 'novas', texto: '3 vagas novas na busca de hoje.', link: '/vagas?status=novas', quando: '2026-12-16', lida: false },
  { id: 2, tipo: 'prazo', texto: 'A bolsa em redes encerra em 3 dias.', link: '/vagas/5', quando: '2026-12-16', lida: false },
  { id: 3, tipo: 'erro', texto: 'A busca de 14/12 falhou por limite da API.', link: '/buscas', quando: '2026-12-14', lida: true },
]

// Vagas que "a próxima busca" vai encontrar quando você clicar em Buscar agora.
export const incomingJobs = [
  v(9, 'Estágio em backend e APIs', 'Figueira Tech', 'Estágio', 'Remoto', 'Brasil', 1700, 30, '2026-12-16', '2027-01-10',
    ['Java', 'Spring', 'Git', 'REST'], ['Keycloak'], 'Site da empresa', 'APIs de autenticação e cadastro para um produto educacional.'),
  v(10, 'Bolsa de desenvolvimento em projeto de extensão', 'Projeto Exemplo (UFSM)', 'Bolsa', 'Híbrido', 'Santa Maria', 800, 20, '2026-12-16', '2026-12-23',
    ['Python', 'React', 'PostgreSQL'], ['Linux'], 'Edital', 'Sistema web para organizar ações de extensão.'),
]
