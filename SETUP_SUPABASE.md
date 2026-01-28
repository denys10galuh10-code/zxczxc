# Инструкция по настройке Netlify + Supabase

## Шаг 1: Создать проект на Supabase

1. Перейти на https://supabase.com
2. Нажать "Start your project"
3. Залогиниться через GitHub или email
4. Создать новый проект

## Шаг 2: Создать таблицы в Supabase

В SQL Editor выполнить следующие запросы:

### Таблица для комментариев
```sql
CREATE TABLE comments (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  movie_id INT NOT NULL,
  user_id UUID NOT NULL,
  text TEXT NOT NULL,
  user_name TEXT,
  avatar TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  CONSTRAINT comments_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

CREATE INDEX comments_movie_id_idx ON comments(movie_id);
CREATE INDEX comments_user_id_idx ON comments(user_id);
```

### Таблица для рейтинга
```sql
CREATE TABLE ratings (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  movie_id INT NOT NULL,
  user_id UUID NOT NULL,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(movie_id, user_id),
  CONSTRAINT ratings_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

CREATE INDEX ratings_movie_id_idx ON ratings(movie_id);
CREATE INDEX ratings_user_id_idx ON ratings(user_id);
```

### Таблица для истории просмотров
```sql
CREATE TABLE watch_history (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id UUID NOT NULL,
  movie_id INT NOT NULL,
  watched_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, movie_id),
  CONSTRAINT watch_history_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

CREATE INDEX watch_history_user_id_idx ON watch_history(user_id);
CREATE INDEX watch_history_watched_at_idx ON watch_history(watched_at);
```

### Таблица для профилей пользователей
```sql
CREATE TABLE user_profiles (
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id UUID UNIQUE NOT NULL,
  nickname TEXT,
  avatar TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  CONSTRAINT user_profiles_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

CREATE INDEX user_profiles_user_id_idx ON user_profiles(user_id);
```

## Шаг 3: Получить ключи доступа

1. В Supabase нажать на "Settings" → "API"
2. Скопировать:
   - `Project URL` (это SUPABASE_URL)   https://frlpiqwkflkuovfpjhmm.supabase.co
   - `anon public` (это SUPABASE_KEY)   sb_publishable_77K5om5Q1PhnHGCCkWUmpg_ZorYDs5O

## Шаг 4: Добавить переменные окружения в Netlify

1. В Netlify Site Settings → Build & Deploy → Environment
2. Добавить переменные:
   - `SUPABASE_URL` = ваш URL
   - `SUPABASE_KEY` = ваш ключ

## Шаг 5: RLS Policy (Row Level Security)

Для безопасности нужно включить RLS и добавить policies.

В SQL Editor для каждой таблицы:

```sql
-- Для комментариев
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view comments"
  ON comments FOR SELECT
  USING (true);

CREATE POLICY "Users can insert their own comments"
  ON comments FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Для рейтинга
ALTER TABLE ratings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view ratings"
  ON ratings FOR SELECT
  USING (true);

CREATE POLICY "Users can manage their own ratings"
  ON ratings FOR ALL
  USING (auth.uid() = user_id);

-- Для истории
ALTER TABLE watch_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own history"
  ON watch_history FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own history"
  ON watch_history FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own history"
  ON watch_history FOR DELETE
  USING (auth.uid() = user_id);

-- Для профилей
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view profiles"
  ON user_profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update their own profile"
  ON user_profiles FOR ALL
  USING (auth.uid() = user_id);
```

## Шаг 6: Установить зависимости локально

```bash
npm install
```

## Шаг 7: Тестировать локально

```bash
netlify dev
```

Приложение будет доступно на http://localhost:8888

## Шаг 8: Развернуть на Netlify

1. Привязать репозиторий GitHub к Netlify
2. Netlify автоматически развернет приложение
3. Переменные окружения будут использованы при деплое
