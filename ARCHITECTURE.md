# CineHub - Структура проекта после миграции на Netlify + Supabase

## 📦 Архитектура

```
┌─────────────────────┐
│   Браузер (Frontend) │
│  HTML/CSS/JavaScript │
└──────────┬──────────┘
           │ HTTP/API
           ▼
┌─────────────────────────────────────┐
│   Netlify Serverless Functions      │
│  (.netlify/functions/*.js)          │
│  - comments.js                      │
│  - ratings.js                       │
│  - history.js                       │
│  - profile.js                       │
└──────────┬──────────────────────────┘
           │ JavaScript SDK
           ▼
┌─────────────────────────────────────┐
│   Supabase (PostgreSQL Database)    │
│  - comments table                   │
│  - ratings table                    │
│  - watch_history table              │
│  - user_profiles table              │
└─────────────────────────────────────┘
```

## 🗂️ Структура файлов

```
основа/
├── index.html              # Главная страница
├── movies.html             # Список фильмов
├── player.html             # Плеер и комментарии
├── profile.html            # Профиль пользователя
├── style.css               # Общие стили
├── package.json            # Зависимости
├── netlify.toml            # Конфиг Netlify
├── netlify/
│   └── functions/          # Serverless функции
│       ├── comments.js     # API для комментариев
│       ├── ratings.js      # API для оценок
│       ├── history.js      # API для истории
│       └── profile.js      # API для профилей
├── SETUP_SUPABASE.md       # Подробная инструкция
└── QUICK_START.md          # Быстрый старт
```

## 🔄 Как работает

### Комментарии
1. Пользователь пишет комментарий в player.html
2. JavaScript отправляет POST запрос на `/.netlify/functions/comments`
3. Функция comments.js подключается к Supabase и сохраняет комментарий
4. При загрузке страницы GET запрос получает все комментарии
5. Комментарии отображаются с никнеймом и аватаркой автора

### Оценки
1. Пользователь кликает на звезду в player.html
2. JavaScript отправляет POST на `/.netlify/functions/ratings`
3. Функция ratings.js проверяет - есть ли уже оценка
4. Если есть - обновляет, если нет - создает новую
5. Оценка привязана к movie_id и user_id

### История просмотров
1. При загрузке фильма вызывается addMovieToHistory()
2. POST запрос на `/.netlify/functions/history`
3. Функция удаляет старую запись этого фильма (если есть)
4. Добавляет новую запись с текущей временной меткой
5. В профиле GET запрос получает последние 50 фильмов

### Профиль
1. На profile.html загружаются данные пользователя
2. GET запрос на `/.netlify/functions/profile?userId=...`
3. Пользователь может изменить никнейм и загрузить аватарку
4. POST запрос сохраняет изменения в Supabase

## 🔐 Безопасность

### Row Level Security (RLS)
- Каждая таблица имеет RLS policies
- Пользователи могут видеть:
  - Все комментарии (public)
  - Все оценки (public)
  - Только свою историю
  - Все профили (public)

### Аутентификация
- Используется Netlify Identity (готовая система)
- Каждый запрос содержит user_id из auth.users
- Serverless функции проверяют user_id

## 📡 API Endpoints

### GET /.netlify/functions/comments?movieId=1
Получить все комментарии для фильма

### POST /.netlify/functions/comments
```json
{
  "movieId": 1,
  "userId": "user_uuid",
  "text": "Отличный фильм!",
  "userName": "Ivan",
  "avatar": "data:image/png;base64,..."
}
```

### GET /.netlify/functions/ratings?movieId=1&userId=user_uuid
Получить оценку пользователя для фильма

### POST /.netlify/functions/ratings
```json
{
  "movieId": 1,
  "userId": "user_uuid",
  "rating": 5
}
```

### GET /.netlify/functions/history?userId=user_uuid
Получить историю просмотров

### POST /.netlify/functions/history
```json
{
  "userId": "user_uuid",
  "movieId": 1
}
```

### GET /.netlify/functions/profile?userId=user_uuid
Получить профиль пользователя

### POST /.netlify/functions/profile
```json
{
  "userId": "user_uuid",
  "nickname": "Ivan",
  "avatar": "data:image/png;base64,..."
}
```

## 🚀 Развертывание

1. Создать Supabase проект
2. Создать таблицы и policies
3. Залить на GitHub
4. Подключить к Netlify
5. Добавить SUPABASE_URL и SUPABASE_KEY в environment variables
6. Deploy

## 💡 Что происходит локально

При локальной разработке:
- `netlify dev` запускает локальный Netlify environment
- Функции работают как на production
- Можно тестировать без публикации

## 🔄 Кэширование на клиенте

Для быстроты некоторые данные кэшируются в localStorage:
- `user_nickname_{userId}` - никнейм пользователя
- `user_avatar_{userId}` - аватарка пользователя
- `theme` - тема оформления

Когда пользователь сохраняет профиль, данные идут на сервер И сохраняются локально.

## ⚠️ Ограничения

1. **Аватарки в Base64** - если очень большие, могут медленно загружаться
   - Решение: использовать Netlify Large Media или Cloudinary

2. **Прямые запросы в Supabase** - нельзя, только через Netlify Functions
   - Это для безопасности (контролируем доступ)

3. **Реал-тайм обновления** - нет, нужно перезагружать страницу
   - Решение: добавить Supabase Realtime subscription

## 🎯 Будущие улучшения

- [ ] Realtime комментарии (Supabase Realtime)
- [ ] Облачное хранилище аватарок (Cloudinary/S3)
- [ ] Избранные фильмы
- [ ] Рекомендации на основе истории
- [ ] Поиск по комментариям
- [ ] Сортировка комментариев (новые/популярные)
