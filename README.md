лабораторні з дпз

## Лабораторна 4

Реалізовано strategy-based output для CSV-обробки:

1. Читання CSV винесене в окремий модуль `backend/src/csv/read-csv.ts`.
2. Вивід повідомлень винесений у стратегії `backend/src/output`.
3. Перемикання між `console` та `kafka` робиться через `backend/src/config/output.config.json`.

Щоб змінити спосіб виводу, достатньо поміняти поле `strategy` у цьому JSON-файлі.

## Запуск

### 1. Підняти інфраструктуру

Запусти тільки базові сервіси:

```bash
docker compose up -d
```

Це підніме:

- PostgreSQL на `localhost:5432`
- Redis на `localhost:6379`
- Kafka на `localhost:9092`
- Kafka UI на `http://localhost:8080`

### 2. Налаштувати режим виводу

У файлі `backend/src/config/output.config.json` є поле `strategy`:

- `console` - повідомлення друкуються в термінал
- `kafka` - повідомлення надсилаються в Kafka topic `rides-output`
- `redis` - повідомлення публікуються в Redis channel `rides-output`

Для Kafka-режиму нічого в коді змінювати не треба, тільки JSON-конфіг.
Для Redis-режиму змінюється тільки JSON-конфіг, а підключення береться з `REDIS_URL` у `.env`.

### 3. Запустити бекенд

У окремому терміналі:

```bash
npm run dev
```

### 4. Запустити імпорт або генерацію CSV

Якщо треба згенерувати дані:

```bash
npm run generate:csv
```

Потім імпортувати їх:

```bash
npm run import:csv
```

### 5. Перевірити результат

- Для `console`-режиму дивись термінал.
- Для `kafka`-режиму відкрий `http://localhost:8080` і подивись topic `rides-output`.
- Для `redis`-режиму підпишись на channel `rides-output` будь-яким Redis-клієнтом.
