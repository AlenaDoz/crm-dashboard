# CRM Dashboard — отдел продаж

React + TypeScript + Redux Toolkit + MUI. Mock REST API на json-server.

## Локально

```bash
npm install
npm run dev
```

Откройте http://127.0.0.1:5173/

Демо-вход: `manager@crm.local` / `manager`

## GitHub

### 1. Создайте репозиторий

На https://github.com/new — имя, например `crm-dashboard`, без README (он уже в проекте).

### 2. Первый push

```bash
cd /Users/alenadoz/Projects/crm-dashboard
git add .
git commit -m "Initial commit: CRM dashboard"
git branch -M main
git remote add origin https://github.com/ВАШ_ЛОГИН/crm-dashboard.git
git push -u origin main
```

Замените `ВАШ_ЛОГИН` на свой GitHub username. При HTTPS GitHub запросит логин и [Personal Access Token](https://github.com/settings/tokens) вместо пароля.

**SSH:**

```bash
git remote add origin git@github.com:ВАШ_ЛОГИН/crm-dashboard.git
git push -u origin main
```

## Деплой

Проект из **двух частей**: статический фронт (Vite) и API (json-server). В production фронт обращается к API по переменной `VITE_API_URL`.

### Шаг A — API на Render (бесплатный тариф)

1. Залейте код на GitHub (см. выше).
2. https://dashboard.render.com → **New** → **Blueprint** → подключите репозиторий (или **Web Service** вручную).
3. Если вручную:
   - **Build Command:** `npm install`
   - **Start Command:** `npx json-server db.json -p $PORT -h 0.0.0.0`
4. После деплоя скопируйте URL, например `https://crm-dashboard-api.onrender.com`.

На бесплатном плане сервис «засыпает» — первый запрос может идти 30–60 секунд.

### Шаг B — фронт на Vercel

1. https://vercel.com → **Add New Project** → Import из GitHub.
2. **Framework Preset:** Vite  
3. **Build Command:** `npm run build`  
4. **Output Directory:** `dist`  
5. **Environment Variables:**

   | Name | Value |
   |------|--------|
   | `VITE_API_URL` | `https://crm-dashboard-api.onrender.com` (ваш URL API без `/` в конце) |

6. **Deploy**.

`vercel.json` уже настроен для React Router (все маршруты → `index.html`).

### Фронт на Netlify

1. Сначала задеплойте API на Render (см. «Шаг A») и скопируйте URL.
2. https://app.netlify.com → **Add new site** → **Import an existing project** → **GitHub** → репозиторий `crm-dashboard`.
3. Netlify подхватит `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. **Site configuration → Environment variables** → **Add a variable**:
   - **Key:** `VITE_API_URL`
   - **Value:** `https://ваш-api.onrender.com` (без `/` в конце)
   - Scope: **All** (или только Production)
5. **Deploy site** (или **Trigger deploy** после добавления переменной).
6. Сайт будет на `https://случайное-имя.netlify.app`; домен можно сменить в **Domain management**.

Проверка: откройте сайт → войдите демо-аккаунтом. Если пустые таблицы — проверьте `VITE_API_URL` и что API на Render запущен.

**Локальная проверка production-сборки:**

```bash
VITE_API_URL=https://ваш-api.onrender.com npm run build
npm run preview
```

### Другие хостинги фронта

- **Cloudflare Pages:** build `npm run build`, output `dist`, env `VITE_API_URL`, redirect `/* /index.html 200`.

### CORS

json-server отдаёт CORS по умолчанию. Если API на другом домене и запросы блокируются — проверьте URL в `VITE_API_URL` (без лишнего `/api` в конце: в коде пути вида `/clients`, база — корень сервера).

## Скрипты

| Команда | Описание |
|---------|----------|
| `npm run dev` | API + Vite |
| `npm run build` | Сборка в `dist/` |
| `npm run preview` | Просмотр production-сборки |
