# 💇‍♀️ AgendaPro — Sistema de Agendamento para Salão de Beleza

O **AgendaPro** é uma aplicação web full-stack desenvolvida para gerenciar serviços e agendamentos de um salão de beleza, aplicando regras de negócio para prevenção de conflitos de horários e controle de status em tempo real.

## 🚀 Funcionalidades

- **Prevenção de Conflitos de Horário:** Validação no back-end que bloqueia automaticamente reservas duplicadas na mesma data e horário.
- **Gestão de Status:** Controle completo do ciclo do atendimento (*Agendado*, *Concluído* e *Cancelado*, liberando o horário automaticamente em caso de cancelamento).
- **Catálogo de Serviços Relacional:** Integração entre tabelas de serviços (preço e duração) e agendamentos de clientes.
- **Seed Automático:** Popula serviços iniciais automaticamente na primeira inicialização caso o banco esteja vazio.

## 🛠️ Tecnologias Utilizadas

- **Back-end:** Node.js, TypeScript, Express
- **Banco de Dados & ORM:** PostgreSQL (hospedado no Neon), Prisma ORM
- **Front-end:** HTML5, CSS3, JavaScript (Fetch API)
- **Deploy:** Vercel (Serverless Functions)

## ⚙️ Como rodar o projeto localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com
   cd agendapro
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente:**
   Crie um arquivo `.env` na raiz do projeto com a sua URL do PostgreSQL:
   ```env
   DATABASE_URL="sua-url-de-conexao-postgresql"
   ```

4. **Sincronize o banco de dados:**
   ```bash
   npx prisma db push
   ```

5. **Inicie o servidor:**
   ```bash
   npm run dev
   ```
   Acesse `http://localhost:3000` no navegador.