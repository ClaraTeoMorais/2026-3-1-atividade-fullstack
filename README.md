# 2026.3.1 - POS - Frondend web e Backend api restfull

## Informações gerais

- **Público alvo**: alunos da disciplina de **Programação orientada a serviços** do curso de [Infoweb](https://diatinf.ifrn.edu.br/cursos/tecnico-em-informatica-para-internet/) na [DIATINF](https://diatinf.ifrn.edu.br/) no [CNAT-IFRN](https://portal.ifrn.edu.br/campus/natalcentral/)
- **Professor**: [L A Minora](https://github.com/leonardo-minora/)
- **Objetivo**:
  1. Atividade avaliativa para construção de aplicativo com frontend web e backend api restfull

[A descrição da atividade](atividade.md)

---
## Relato da atividade
Clara Teodósio de Morais
- [Linkedin](https://www.linkedin.com/in/clara-teodosio/)
- [Git Hub](https://github.com/ClaraTeoMorais)

### Componentes e tecnologias

O **diatinf x** é uma réplica simplificada do X, feita com abordagem *mobile first* e a paleta de cores da DIATINF.

**Frontend (`/web`)**
* React com TypeScript, criado com Vite
* React Router (navegação entre telas)
* CSS puro, com as cores da identidade visual da DIATINF

**Backend (`/api`)**
* Node.js com Express e TypeScript
* Prisma ORM
* PostgreSQL (em contêiner Docker)
* JWT e bcryptjs (autenticação por usuário e senha)
* Zod (validação dos dados)

**Funcionalidades**
* Cadastro e login com nome de usuário e senha
* Tela inicial com publicações de outros usuários
* Nova publicação (somente texto, até 280 caracteres)
* Lista das minhas publicações
* Pesquisa de publicações
* Comentários com respostas encadeadas
* Avaliação de 1 a 3 estrelas
* Perfis públicos, com edição do próprio perfil

### Agente de IA

Usei o **Claude (Anthropic)** como programador-par (*AI Pair Programmer*), em conversa passo a passo enquanto eu executava tudo no GitHub Codespaces.

* Ele sugeriu a arquitetura (React + Express + Prisma + PostgreSQL) e o modelo do banco (usuário, post, comentário e avaliação).
* Gerou o código da API e do frontend, que eu colei, executei e testei.
* Me orientou nos comandos do terminal, e eu informei as saídas e os erros que apareceram.
* A interface seguiu como referência a imagem `diatinf-x.jpg`, sugerida pelo Gemini na própria atividade.

### Execução do projeto

**Vídeo do projeto em execução:** [assistir ao vídeo](video-atividade.mp4)

Como executar (precisa de Node.js e Docker):

```bash
# 1. Banco de dados
docker run -d --name diatinfx-db -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=diatinfx -p 5432:5432 postgres:16

# 2. Backend
cd api
# crie o arquivo api/.env com:
#   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/diatinfx"
#   JWT_SECRET="um-texto-longo-e-aleatorio"
npm install
npx prisma migrate dev
npm run dev        # API em http://localhost:3000

# 3. Frontend (em outro terminal)
cd web
npm install
npm run dev        # abrir http://localhost:5173
```

---
