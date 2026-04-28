# TaskFlow

Aplicação fullstack de gerenciamento de tarefas com autenticação JWT.

## 🚀 Tecnologias

**Backend**
- Java 17
- Spring Boot 3
- Spring Security + JWT
- PostgreSQL
- JPA/Hibernate

**Frontend**
- React 18
- Vite
- Tailwind CSS
- Axios

## ✅ Funcionalidades

- Cadastro e login de usuários
- Autenticação com JWT
- Criar, listar, atualizar e deletar tarefas
- Status das tarefas: A fazer, Em andamento, Concluído
- Rotas protegidas no frontend

## 🏗️ Arquitetura

O projeto segue arquitetura em camadas no backend:
- **Controller** → recebe as requisições HTTP
- **Service** → contém a lógica de negócio
- **Repository** → acesso ao banco de dados
- **Entity** → mapeamento das tabelas com JPA

## ⚙️ Como rodar localmente

### Pré-requisitos
- Java 17
- Node.js 20+
- PostgreSQL

### Backend
```bash
cd backend/backend
.\mvnw.cmd spring-boot:run
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Banco de dados
Criei um banco PostgreSQL chamado `taskflow` e configurei as credenciais em `backend/backend/src/main/resources/application.yaml`.

## 📸 Preview

> Tela de login e dashboard com listagem de tarefas

## 👤 Autor

**Joais** — [[LinkedIn](https://linkedin.com/in/seu-perfil](https://www.linkedin.com/in/joais-melo-2701633ab)) | [GitHub](https://github.com/joaisdev)
