# Быстрый старт: Netlify + Supabase

## ⚡ 5 минут на развертывание

### Шаг 1: Создать Supabase проект
1. Перейти https://supabase.com → нажать "Start your project"
2. Залогиниться или зарегистрироваться
3. Создать новый проект (выбрать регион ближе к вам)
4. Ждать ~2 минуты пока инициализируется

### Шаг 2: Создать таблицы
1. В Supabase открыть "SQL Editor"
2. Создать новый запрос
3. Скопировать всё содержимое из файла `SETUP_SUPABASE.md` (до раздела Policies)
4. Выполнить запрос (кнопка Run)

### Шаг 3: Добавить RLS Policies
1. В SQL Editor создать новый запрос
2. Скопировать раздел "RLS Policy" из `SETUP_SUPABASE.md`
3. Выполнить

### Шаг 4: Получить ключи
1. Перейти Settings → API
2. Скопировать:
   - **Project URL** (это будет SUPABASE_URL)
   - **anon public** ключ (это будет SUPABASE_KEY)

### Шаг 5: Развернуть на Netlify
1. Залить проект на GitHub
2. Перейти https://app.netlify.com
3. Нажать "Add new site" → "Connect to Git"
4. Выбрать репозиторий
5. В Build settings:
   - Build command: `npm install`
   - Publish directory: `.` (корень)
    7:25:21 PM: Netlify Build                                                 
7:25:21 PM: ────────────────────────────────────────────────────────────────
7:25:21 PM: ​
7:25:21 PM: ❯ Version
7:25:21 PM:   @netlify/build 35.5.13
7:25:21 PM: ​
7:25:21 PM: ❯ Flags
7:25:21 PM:   accountId: 67cd8b7732a61428ca2d3d0e
7:25:21 PM:   baseRelDir: true
7:25:21 PM:   buildId: 697a4679b17c382b152045f2
7:25:21 PM:   deployId: 697a4679b17c382b152045f4
7:25:21 PM: ​
7:25:21 PM: ❯ Current directory
7:25:21 PM:   /opt/build/repo
7:25:21 PM: ​
7:25:21 PM: ❯ Config file
7:25:21 PM:   No config file was defined: using default values.
7:25:21 PM: ​
7:25:21 PM: ❯ Context
7:25:21 PM:   production
7:25:21 PM: ​
7:25:21 PM: ❯ Installing extensions
7:25:21 PM:    - neon
7:25:40 PM: ​
7:25:40 PM: ❯ Loading extensions
7:25:40 PM:    - neon
7:25:41 PM: ​
7:25:41 PM: Build command from Netlify app                                
7:25:41 PM: ────────────────────────────────────────────────────────────────
7:25:41 PM: ​
7:25:41 PM: $ npm install
7:25:41 PM: npm error code ENOENT
7:25:41 PM: npm error syscall open
7:25:41 PM: npm error path /opt/build/repo/package.json
7:25:41 PM: npm error errno -2
7:25:41 PM: npm error enoent Could not read package.json: Error: ENOENT: no such file or directory, open '/opt/build/repo/package.json'
7:25:41 PM: npm error enoent This is related to npm not being able to find a file.
7:25:41 PM: npm error enoent
7:25:41 PM: npm error A complete log of this run can be found in: /opt/buildhome/.npm/_logs/2026-01-28T17_25_41_407Z-debug-0.log
7:25:42 PM: Failed during stage 'building site': Build script returned non-zero exit code: 2 (https://ntl.fyi/exit-code-2)
7:25:42 PM: ​
7:25:42 PM: "build.command" failed                                        
7:25:42 PM: ────────────────────────────────────────────────────────────────
7:25:42 PM: ​
7:25:42 PM:   Error message
7:25:42 PM:   Command failed with exit code 254: npm install (https://ntl.fyi/exit-code-254)
7:25:42 PM: ​
7:25:42 PM:   Error location
7:25:42 PM:   In Build command from Netlify app:
7:25:42 PM:   npm install
7:25:42 PM: ​
7:25:42 PM:   Resolved config
7:25:42 PM:   build:
7:25:42 PM:     command: npm install
7:25:42 PM:     commandOrigin: ui
7:25:42 PM:     publish: /opt/build/repo
7:25:42 PM:     publishOrigin: ui
7:25:42 PM: Build failed due to a user error: Build script returned non-zero exit code: 2
7:25:42 PM: Failing build: Failed to build site
7:25:42 PM: Finished processing build request in 28.038s
### Шаг 6: Добавить переменные окружения
1. В Netlify Site Settings → Build & Deploy → Environment
2. Нажать "Edit variables"
3. Добавить:
   ```
   SUPABASE_URL = ваш_URL_из_step_4
   SUPABASE_KEY = ваш_KEY_из_step_4
   ```
4. Переразвернуть сайт (Deploys → Trigger deploy)

## ✅ Готово!

Теперь все данные будут сохраняться на сервере Supabase!

## 📝 Что хранится где

| Функция | Таблица | Хранилище |
|---------|---------|-----------|
| Комментарии | comments | Supabase |
| Оценки фильмов | ratings | Supabase |
| История просмотров | watch_history | Supabase |
| Профиль пользователя | user_profiles | Supabase (аватар в Base64) |
| Тема сайта | - | localStorage (браузер) |

## 🔒 Безопасность

- Все данные привязаны к пользователю (user_id из Netlify Identity)
- RLS policies обеспечивают, что пользователи видят только свои данные
- Комментарии видны всем (по дизайну)

## 🐛 Если что-то не работает

1. Откройте консоль браузера (F12)
2. Проверьте Network tab → посмотрите ошибки от API
3. Убедитесь что SUPABASE_URL и SUPABASE_KEY правильные
4. Проверьте что таблицы созданы в Supabase
5. Убедитесь что RLS policies добавлены

## 📚 Полная документация

Смотрите файл `SETUP_SUPABASE.md` для подробных инструкций.
