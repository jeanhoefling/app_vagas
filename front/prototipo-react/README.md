# APP VAGAS: protótipo em React

Front completo, sem backend. Serve para decidir o que o app precisa ter antes de escrever o Java.

## Rodar
    npm install
    npm run dev      # abre em http://localhost:5173

Precisa de Node 18 ou mais novo.

## Onde está cada coisa
| Arquivo | Papel | Por que existe |
|---|---|---|
| src/main.jsx | rotas | um lugar só para ver todas as telas |
| src/api/mockApi.js | API falsa (localStorage) | é o único arquivo que muda quando o back existir |
| src/data/seed.js | dados fictícios | mostra o formato dos objetos (futuras tabelas) |
| src/store.jsx | estado global | guarda o que a API devolveu e avisa as telas |
| src/lib.js | datas e compatibilidade | regra que provavelmente vai para o back |
| src/pages/ | telas | |
| src/components/ | peças reaproveitadas | |

## Funcionalidades para você aprovar ou cortar
- [ ] Login, criar conta, recuperar senha
- [ ] Cadastro em passos: dados, objetivo, habilidades, trajetória, preferências
- [ ] Início com resumo, melhores vagas, prazos e completude do perfil
- [ ] Lista de vagas com filtros, ordenação e filtros salvos
- [ ] Detalhe com compatibilidade explicada requisito a requisito
- [ ] Ajuda do Gemini por vaga: apresentação, entrevista, estudo, currículo
- [ ] Ocultar vaga informando o motivo, que volta como contexto da busca
- [ ] Quadro de candidaturas com anotações
- [ ] Mercado: tecnologias mais pedidas e lacunas
- [ ] Histórico das buscas diárias e prévia do que vai para o Gemini
- [ ] Avisos, ajustes, tema, exportar dados

## Contrato sugerido para o Spring
    POST   /api/auth/registrar | /login | /recuperar-senha   (ou Keycloak)
    GET/PUT /api/me/perfil
    GET/PUT /api/me/preferencias
    GET/PUT /api/me/configuracoes
    GET    /api/vagas?status=&q=&tipo=&modalidade=&cidade=&valor=&match=&prazo=&ordem=
    GET    /api/vagas/{id}
    PATCH  /api/vagas/{id}                  salva, oculta, motivo, nova
    POST   /api/vagas/{id}/assistente
    GET    /api/candidaturas
    PUT/DELETE /api/candidaturas/{vagaId}
    GET/POST/DELETE /api/filtros
    GET    /api/buscas        POST /api/buscas  (buscar agora)
    GET    /api/notificacoes  PATCH /api/notificacoes/lidas

## Tabelas prováveis
usuario, perfil, habilidade, experiencia, preferencia, vaga, vaga_usuario
(salva, oculta, compatibilidade), candidatura, filtro_salvo, execucao_busca, notificacao.

`vaga` e `vaga_usuario` ficam separadas porque a vaga é um fato do mundo e
"salva/oculta" é a relação de um usuário com ela.

## Limites do protótipo
- Login não valida nada.
- "Buscar agora" insere duas vagas de exemplo.
- Os textos do Gemini são modelos fixos.
- A data de "hoje" é fixa em 16/12/2026 (src/lib.js).
