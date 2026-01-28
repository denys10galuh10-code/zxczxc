# 🚀 Развертывание на Netlify за 10 минут

## Предпосылки
- Аккаунт GitHub
- Аккаунт Netlify
- Аккаунт Supabase

## ⚡ Процесс

### 1️⃣ Подготовка Supabase (3 минуты)

**Создать проект:**
1. Перейти https://supabase.com
2. Sign Up / Login
3. New Project → выбрать регион → Create

**Создать таблицы (скопировать SQL):**
1. Откройте SQL Editor
2. Скопируйте ВСЁ содержимое **SETUP_SUPABASE.md** до раздела "RLS Policy"
3. Нажмите Run

**Добавить RLS Policies:**
1. Создать новый SQL запрос
2. Скопировать раздел "RLS Policy" из **SETUP_SUPABASE.md**
3. Нажать Run

**Получить ключи:**
1. Settings → API
2. Скопировать Project URL → SUPABASE_URL
3. Скопировать anon public → SUPABASE_KEY

### 2️⃣ Подготовка GitHub (2 минуты)

**Инициализировать git:**
```bash
cd c:\Users\ssqwoss\Desktop\основа
git init
git add .
git commit -m "Initial commit"
```

**Создать репозиторий на GitHub:**
1. Перейти https://github.com/new
2. Create repository
3. Назвать его `cinehub` (или как хотите)
4. НЕ инициализировать README

**Запушить код:**
```bash
git remote add origin https://github.com/ВАШ_ЮЗЕР/cinehub.git
git branch -M main
git push -u origin main
```

### 3️⃣ Развернуть на Netlify (5 минут)

**Подключить к Netlify:**
1. Перейти https://app.netlify.com
2. "Add new site" → "Import an existing project"
3. GitHub → авторизоваться
4. Выбрать репозиторий `cinehub`

**Конфигурация:**
- Build command: `npm install` (оставить как есть)
- Publish directory: `.` (это корень проекта)
- Нажать "Deploy site"

**Добавить переменные окружения:**
1. Site settings → Build & deploy → Environment
2. "Edit variables"
3. Добавить:
   - `SUPABASE_URL` = скопированный URL
   - `SUPABASE_KEY` = скопированный KEY
4. Нажать Save

**Переразвернуть:**
1. Перейти на Deploys
2. Нажать на последний деплой
3. "Trigger deploy" → "Deploy site"

## ✅ Готово!

Через 1-2 минуты ваш сайт будет в интернете!

**Ссылка будет:** `https://ваш-сайт.netlify.app`

## 🧪 Проверка

1. Откройте сайт в браузере
2. Нажмите "Войти в аккаунт"
3. Авторизуйтесь (GitHub или email)
4. Откройте фильм
5. Попробуйте:
   - Написать комментарий
   - Поставить оценку звездами
   - Отредактировать профиль
6. Все должно работать!

## 🔍 Если не работает

**Проверьте в консоли (F12):**
- Ошибка в Network tab?
- Правильные SUPABASE_URL и KEY?

**Проверьте в Supabase:**
- Таблицы созданы?
- RLS policies добавлены?
- Проект активен?

**Проверьте в Netlify:**
- Функции развернуты? (Build logs)
- Переменные окружения добавлены?
- Недавний деплой успешен?

## 📱 Дополнительно

**Собственное доменное имя:**
1. Site settings → Domain management
2. "Add custom domain"
3. Следовать инструкциям

**SSL сертификат:**
- Netlify автоматически выдает Let's Encrypt

## 💡 Советы

- При изменении кода просто `git push` → автоматический деплой
- Все функции должны быть в `netlify/functions/`
- Переменные окружения читаются из `process.env`
- Логи функций видны в Netlify Deployments

## 🎉 Готово!

Поздравляем! Ваше приложение живет в облаке!

---

**Следующие шаги:**
- Добавить свой домен
- Настроить социальные сети для OAuth
- Добавить Realtime обновления
- Оптимизировать изображения
