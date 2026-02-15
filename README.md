# Данное приложение было создано за 1 полный день

# 🍕 Pizza Menu

Быстрая, бесплатная доставка пиццы за час.  
Проект на **Next.js 14+ (App Router)** + HeroUI + Tailwind.

## ✨ Что внутри

- App Router + Server Components
- HeroUI (красивые компоненты без боли)
- Google Fonts (Roboto + Alegreya)
- Pre-commit хуки (Husky + lint-staged) — код будет чистым, хочешь ты этого или нет 😈
- TypeScript, ESLint, Prettier, Biome-ready (если захочешь перейти)

## 🚀 Как запустить проект

```bash
# 1. Склонируй репозиторий
git clone https://github.com/DenisSoloviev1/pizza-menu.git
cd pizza-menu

# 2. Установи зависимости (pnpm рекомендуется, но npm/yarn тоже работают)
pnpm install
# или
npm install
# или
yarn install

# 3. Запусти в режиме разработки
pnpm dev
# → http://localhost:3000
```

## 🏗️ Сборка и продакшен

```bash
# Собрать production-сборку
pnpm build

# Запустить собранное приложение локально
pnpm start
# → http://localhost:3000
```

## ⚡ Pre-commit магия (Husky)

## Имеется озвучка коммитов

Перед каждым git commit автоматически запускается:

Prettier — форматирование кода
ESLint — поиск и исправление ошибок
TypeScript typecheck — проверка типов

Попробуй специально сломать что-нибудь и закоммитить — увидишь, как Husky тебя отругает.
А потом сделай нормальный коммит — почувствуешь разницу и гордость ✨
