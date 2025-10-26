# SMM Preview Creator - MVP

**Інструмент для створення прев'ю та відео для соціальних мереж з інтеграцією ШІ**

## 📋 Огляд проєкту

SMM Preview Creator — це веб-застосунок для SMM-спеціалістів, контент-менеджерів і бізнесів, який дозволяє швидко створювати професійні прев'ю для постів і сторіз у соціальних мережах.

### Основні можливості

- ✨ Візуальний редактор для створення прев'ю (canvas-based)
- 🖼️ Завантаження та обробка фото
- 📝 Накладання тексту з налаштуванням шрифтів, кольорів, розміщення
- 🎨 Додавання логотипів, фонів, шарів
- 💾 Збереження та використання шаблонів
- 🤖 AI-генерація заголовків, описів, хештегів (OpenAI)
- 📤 Експорт у різних форматах та розмірах для різних соцмереж
- 💳 Модель підписки (Free, Pro, Team) через Stripe

## 🏗️ Архітектура

Проєкт побудований як monorepo з наступною структурою:

```
smm-preview-creator/
├── apps/
│   ├── frontend/          # Next.js 14+ (TypeScript + Tailwind)
│   └── backend/           # NestJS (TypeScript)
├── packages/
│   └── shared-types/      # Спільні TypeScript типи
├── docker-compose.yml     # Локальна розробка (Postgres + Redis)
└── .github/workflows/     # CI/CD (GitHub Actions)
```

### Технологічний стек

**Frontend:**
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- Fabric.js / Konva для canvas-редактора
- Cloudinary React SDK

**Backend:**
- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- Redis (BullMQ для черг)
- JWT authentication

**Інтеграції:**
- Cloudinary (медіа-сторедж)
- OpenAI (AI генерація)
- Stripe (платежі)

## 🚀 Швидкий старт

### Вимоги

- Node.js >= 18.0.0
- npm >= 9.0.0
- Docker & Docker Compose (для локального PostgreSQL і Redis)

### Встановлення

1. **Клонувати репозиторій:**
```bash
git clone <repository-url>
cd smm-preview-creator
```

2. **Встановити залежності:**
```bash
npm install
```

3. **Налаштувати змінні середовища:**

**Frontend** (`apps/frontend/.env`):
```bash
cp apps/frontend/.env.example apps/frontend/.env
# Відредагуйте .env файл з вашими ключами
```

**Backend** (`apps/backend/.env`):
```bash
cp apps/backend/.env.example apps/backend/.env
# Відредагуйте .env файл з вашими ключами
```

4. **Запустити БД (PostgreSQL + Redis):**
```bash
npm run docker:up
```

5. **Виконати міграції БД:**
```bash
npm run prisma:migrate
npm run prisma:generate
```

6. **Запустити додаток:**
```bash
# Розробка (frontend + backend одночасно)
npm run dev

# Або окремо:
npm run dev:frontend  # http://localhost:3000
npm run dev:backend   # http://localhost:3001
```

## 📚 Документація

### API Endpoints

#### Authentication
- `POST /api/auth/register` - Реєстрація користувача
- `POST /api/auth/login` - Вхід
- `POST /api/auth/refresh` - Оновлення токенів

#### Users
- `GET /api/users/me` - Профіль користувача (requires auth)

#### Projects (To be implemented)
- `GET /api/projects` - Список проєктів
- `POST /api/projects` - Створити проєкт
- `GET /api/projects/:id` - Отримати проєкт
- `PATCH /api/projects/:id` - Оновити проєкт
- `DELETE /api/projects/:id` - Видалити проєкт

#### Templates (To be implemented)
- `GET /api/templates` - Список шаблонів
- `POST /api/templates` - Створити шаблон
- `GET /api/templates/:id` - Отримати шаблон
- `PATCH /api/templates/:id` - Оновити шаблон
- `DELETE /api/templates/:id` - Видалити шаблон

#### Media & Uploads (To be implemented)
- `POST /api/uploads` - Отримати підпис для завантаження в Cloudinary
- `POST /api/media` - Зареєструвати медіа
- `GET /api/media/:id` - Метадані медіа

#### Exports (To be implemented)
- `POST /api/exports` - Створити експорт
- `GET /api/exports/:id/status` - Статус експорту

#### AI (To be implemented)
- `POST /api/ai/generate-text` - Генерація тексту

#### Billing (To be implemented)
- `POST /api/billing/checkout` - Створити Stripe checkout session
- `POST /api/billing/webhook` - Stripe webhooks

### База даних

Схема бази даних знаходиться в `apps/backend/prisma/schema.prisma`

Основні таблиці:
- `users` - Користувачі
- `subscriptions` - Підписки
- `projects` - Проєкти
- `templates` - Шаблони прев'ю
- `media` - Медіа файли
- `exports` - Експорти

## 🧪 Тестування

```bash
npm run test           # Запустити всі тести
npm run test:watch     # Watch mode
npm run test:cov       # З покриттям
```

## 🏭 Розгортання

### Frontend (Vercel)
```bash
cd apps/frontend
vercel --prod
```

### Backend (Docker)
```bash
docker build -f apps/backend/Dockerfile -t smm-preview-backend .
docker run -p 3001:3001 smm-preview-backend
```

## 🛣️ Роадмап

### MVP (0-3 місяці) ✅
- [x] Базова архітектура
- [x] Аутентифікація
- [x] Схема БД
- [ ] Редактор прев'ю
- [ ] Експорт зображень
- [ ] AI генерація тексту
- [ ] Інтеграція Stripe
- [ ] Базовий UI/UX

### v1.0 (3-6 місяців)
- [ ] Team-рахунки та права доступу
- [ ] Відео-експорти
- [ ] Інтеграція з Canva API
- [ ] Публікація в Meta (Facebook/Instagram)
- [ ] Advanced AI features
- [ ] Mobile-responsive UI

### v2.0+ (6-12 місяців)
- [ ] Автопублікація постів
- [ ] Marketplace шаблонів
- [ ] Collaboration в реальному часі
- [ ] White-label для агентств

## 📄 Ліцензія

[Вкажіть ліцензію]

## 👥 Команда

[Вкажіть інформацію про команду]

## 🤝 Внесок

[Інструкції для контриб'юторів]

## 📞 Контакти

[Контактна інформація]
