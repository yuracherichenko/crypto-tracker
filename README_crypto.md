# 市場 Crypto Tracker

Крипто трекер в стиле аниме хакера с анимированной матрицей, графиками и данными в реальном времени.

![Next.js](https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-blue?style=for-the-badge&logo=typescript)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-red?style=for-the-badge)

---

## ✨ Возможности

- 🎌 **Аниме хакер стиль** — матрица из японских иероглифов на фоне, неоновые цвета
- 📊 **Список монет** — топ 20 криптовалют по капитализации с ценами и изменениями за 24ч
- 🔍 **Поиск** — поиск монеты по названию или символу
- 📈 **График цены** — интерактивный график с выбором таймфрейма (1д, 7д, 30д, 90д)
- 💹 **Детали монеты** — цена, макс/мин за 24ч, капитализация, объём торгов
- ⚡ **Кэширование** — TanStack Query кэширует данные и обновляет каждые 30 секунд
- 💀 **Скелетон загрузки** — красивая анимация пока данные загружаются

---

## 🛠️ Стек технологий

- **Next.js 16** — React фреймворк с App Router и динамическим роутингом
- **TypeScript** — типизация всех данных API
- **TanStack Query** — кэширование и управление запросами
- **Recharts** — графики цен
- **Tailwind CSS** — стилизация
- **Shadcn UI** — UI компоненты
- **Canvas API** — анимация матрицы из иероглифов
- **CoinGecko API** — бесплатные данные о криптовалютах

---

## 🚀 Как запустить

```bash
git clone https://github.com/yuracherichenko/crypto-tracker.git
cd crypto-tracker
npm install
npm run dev
```

Открой **http://localhost:3000**

---

## 📡 API

Проект использует **CoinGecko Public API** — бесплатно, без регистрации и API ключа.

| Эндпоинт | Описание |
|----------|----------|
| `/coins/markets` | Список монет с ценами |
| `/coins/:id` | Детали конкретной монеты |
| `/coins/:id/market_chart` | История цен для графика |

Лимит — 30 запросов в минуту.

---

## 📁 Структура проекта

```
crypto-tracker/
├── src/
│   ├── app/
│   │   ├── page.tsx              ← Главная страница со списком монет
│   │   ├── about/
│   │   │   └── page.tsx          ← Страница об API
│   │   ├── coin/
│   │   │   └── [id]/
│   │   │       └── page.tsx      ← Страница монеты с графиком
│   │   └── providers.tsx         ← TanStack Query Provider
│   ├── components/
│   │   ├── CoinCard.tsx          ← Карточка монеты
│   │   ├── CoinSkeleton.tsx      ← Скелетон загрузки
│   │   ├── MatrixBackground.tsx  ← Анимация матрицы
│   │   └── Footer.tsx            ← Футер
│   ├── lib/
│   │   └── api.ts                ← Запросы к CoinGecko API
│   └── types/
│       └── index.ts              ← TypeScript типы
```

---

## 🤖 Роль ИИ в разработке

Проект создан в процессе обучения frontend разработке с помощью **Claude AI** как наставника. ИИ помогал объяснять концепции и разбирать ошибки — весь код писался и понимался самостоятельно.

---

## 👨‍💻 Автор

**Черниченко Юрий** — начинающий frontend разработчик

- GitHub: [github.com/yuracherichenko](https://github.com/yuracherichenko)
- Деплой: [crypto-tracker.netlify.app](https://crypto-tracker.netlify.app)
