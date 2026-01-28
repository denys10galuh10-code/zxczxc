# 📁 Структура проекта CineHub

## 🏠 Главные файлы

### Frontend (HTML/CSS/JS)
```
index.html          - Главная страница с кнопками входа
movies.html         - Список всех фильмов с фильтрацией
player.html         - Плеер + комментарии + оценки
profile.html        - Профиль пользователя + история
style.css           - Общие стили для всех страниц
```

## 🔧 Backend (Netlify Functions)

```
netlify/functions/
├── comments.js     - API для комментариев (GET/POST)
├── ratings.js      - API для оценок (GET/POST)
├── history.js      - API для истории просмотров (GET/POST)
└── profile.js      - API для профилей (GET/POST)
```

## ⚙️ Конфигурация

```
package.json        - Зависимости проекта
netlify.toml        - Конфиг Netlify (функции, переменные)
.env.example        - Шаблон переменных окружения
.gitignore          - Файлы для игнорирования в Git
```

## 📚 Документация

```
QUICK_START.md           - Быстрый старт за 5 минут ⭐ НАЧНИТЕ ОТСЮДА
SETUP_SUPABASE.md        - Подробная инструкция Supabase
ARCHITECTURE.md          - Архитектура и как это работает
MIGRATION_COMPLETE.md    - Что было сделано при миграции
```

## 🗄️ База данных (Supabase)

```
comments          - Комментарии к фильмам
ratings           - Оценки фильмов (1-5 звезд)
watch_history     - История просмотренных фильмов
user_profiles     - Профили пользователей
```

## 🎨 Особенности проекта

### 🔐 Аутентификация
- Netlify Identity (встроенная система)
- GitHub OAuth поддерживается

### 📱 Адаптивность
- Полная поддержка мобильных (480px+)
- Планшеты (768px+)
- Десктоп (1024px+)

### 🌙 Темы
- Светлая тема
- Темная тема (по умолчанию)
- Сохраняется в браузере

### 💬 Комментарии
- Видны всем пользователям
- С аватаркой и никнеймом автора
- Сохраняются на сервере (Supabase)

### ⭐ Оценки
- Интерактивные звезды (1-5)
- Сохраняются на сервере
- Используются для рекомендаций

### 📺 История
- Последние 50 просмотренных фильмов
- Только для авторизованных пользователей
- Видна в профиле

### 👤 Профиль
- Редактируемый никнейм
- Загрузка аватарки
- История просмотров

## 🚀 Развертывание

### Локально
```bash
npm install
netlify dev
```

### На Netlify
1. Залить на GitHub
2. Подключить к Netlify
3. Добавить env переменные
4. Deploy

## 📊 Технологический стек

**Frontend:**
- HTML5
- CSS3 (flexbox, grid)
- JavaScript (ES6+)
- Netlify Identity Widget

**Backend:**
- Node.js
- Netlify Serverless Functions

**База данных:**
- Supabase (PostgreSQL)
- Row Level Security (RLS)

**Хостинг:**
- Netlify

## 🔄 Поток данных

```
Браузер → Netlify Functions → Supabase Database
Database → Netlify Functions → Браузер
```

Все запросы идут через API endpoints в Netlify Functions для безопасности.

## 📋 Чек-лист для развертывания

- [ ] Читать QUICK_START.md
- [ ] Создать Supabase проект
- [ ] Создать таблицы в Supabase
- [ ] Добавить RLS policies
- [ ] Получить SUPABASE_URL и SUPABASE_KEY
- [ ] Залить на GitHub
- [ ] Подключить к Netlify
- [ ] Добавить переменные окружения
- [ ] Развернуть
- [ ] Тестировать!

## ✨ Готово к использованию!

Все функции работают и готовы к production.

Начните с файла **QUICK_START.md** →
