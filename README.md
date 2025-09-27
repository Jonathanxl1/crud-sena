# Sena crud – Nuxt TODO App

Sena crud is a Nuxt 4 application that showcases a full-stack Todo manager built with Vuetify 3, Pinia, and Prisma talking to PostgreSQL 17. Users can register, authenticate, and perform complete CRUD operations on their tasks while enjoying a themed UI.

---

## ✨ Highlights

- **Authentication & Sessions**: Prisma-backed registration, login, and logout with secure session cookies.
- **Todo Management**: Create, update, toggle, and delete todos stored in PostgreSQL.
- **Vuetify Interface**: Custom light theme, navigation drawer, and responsive layout.
- **State Management**: Pinia stores and a global middleware ensure protected routes.
- **Docker Ready**: PostgreSQL 17 is provisioned via Docker Compose for easy local setup.

---

## 🚀 Quick Start

### 1. Install project dependencies

```bash
npm install
# alternative package managers:
# pnpm install
# yarn install
# bun install
```

### 2. Install project dependencies

Create or edit .env with the following keys (replace the placeholder values with your own):

```env
POSTGRES_USER=your_postgres_username
POSTGRES_PASSWORD=your_postgres_password
POSTGRES_DB=sena_crud
POSTGRES_PORT=5432
DATABASE_URL="postgresql://${POSTGRES_USER}:${POSTGRES_PASSWORD}@localhost:${POSTGRES_PORT}/${POSTGRES_DB}?schema=public"
```

### 3. Start the PostgreSQL container

```bash
docker compose up -d
```

### 4. Push the Prisma schema and generate the client

```bash
npm run db:push
npm run db:generate
```

### 5. Seed the default data set

```bash
npm run db:seed
```

### 6. Launch the Nuxt development serve

```bash
npm run dev
```

🔑 Default Credentials
After running the seed script, you can log in with:

Email: admin@sena.edu
Password: secret123
You may also register a new account at /register.

📁 Project Structure

```graphql
.
├─ app/
│  ├─ components/        # TodoForm, TodoList, TodoItem, etc.
│  ├─ layouts/           # Vuetify layout (default.vue)
│  ├─ pages/             # Route pages (login.vue, register.vue, index.vue)
│  ├─ plugins/           # Vuetify plugin with custom theme
│  └─ stores/            # Pinia stores (auth.ts, todo.ts)
├─ dto/                  # Shared DTO TypeScript contracts
├─ prisma/               # Prisma schema and seed script
├─ server/
│  ├─ api/               # Nitro API routes for auth and todos
│  └─ utils/             # Prisma helpers for users, sessions, todos
├─ docker-compose.yml    # PostgreSQL 17 container definition
├─ .env                  # Environment variables (see configuration above)
└─ nuxt.config.ts        # Nuxt configuration (Pinia, Prisma, Vuetify)
```

Here’s the structured data formatted as a Markdown table:

## Key Dependencies

| Package         | Purpose                                      |
| --------------- | -------------------------------------------- |
| nuxt@^4.1.2     | Core framework                               |
| vuetify@^3.10.3 | Material Design component library            |
| @pinia/nuxt     | Pinia integration for Nuxt                   |
| @prisma/client  | Prisma ORM client for PostgreSQL             |
| @mdi/font       | Material Design icons for Vuetify components |

---

## NPM Scripts

| Script              | Description                                 |
| ------------------- | ------------------------------------------- |
| npm run dev         | Start the development server                |
| npm run build       | Produce a production build (Nuxt + Nitro)   |
| npm run preview     | Preview the production build locally        |
| npm run db:push     | Synchronise the Prisma schema with the DB   |
| npm run db:generate | Generate the Prisma client                  |
| npm run db:seed     | Seed the database with default data         |
| npm run db:migrate  | Deploy Prisma migrations (if using migrate) |

---

## Usage Tips

- Seed or register a user account.
- Log in to access the dashboard.
- Create, edit, toggle, or delete todos as needed.
- Log out via the app bar when finished.

---

## Useful Links

- [Nuxt Documentation](https://nuxtjs.org/docs)
- [Vuetify Documentation](https://vuetifyjs.com/en/getting-started/installation/)
- [Prisma Documentation](https://www.prisma.io/docs)

Happy hacking! 🎉
