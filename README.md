# Лабораторная работа 5

GitHub Pages:

https://aliya-aaa.github.io/rpi_laba5/

## Установка и запуск

### 1. Клонировать репозиторий

```bash
git clone https://github.com/Aliya-aaa/rpi_laba3.git
cd rpi_laba3
```

### 2. Установить зависимости

```bash
npm install
```

### 3. Запустить dev-сервер

```bash
npm run dev
```

Сайт будет доступен по адресу: [http://localhost:5173/](http://localhost:5173/)

### 4. Дополнительные команды

```bash
npm run build   # Сборка проекта для продакшена
npm run lint    # Проверка кода линтером oxlint
```

## Структура

```text
src/
├── components/
│   ├── Header/          # Навигационная панель
│   └── Bottom/     # Карточки этапов
├── pages/
│   ├── HomePage.jsx     # Главная страница по макету
│   └── PlaceholderPage.jsx  # Страница для разделов меню
├── App.jsx              # Конфигурация маршрутов
├── index.css            # Глобальные стили и цветовые переменные
└── main.jsx             # Точка входа
```

## Метрики до

Performance: 62

First Contentful Paint: 2.6 s

Total Blocking Time: 0 ms

Speed Index: 2.7 s

Largest Contentful Paint: 4.7 s

Cumulative Layout Shift: 0

Accessibility: 94

Best Practices: 100

SEO: 82

## Метрики после

Performance: 62

First Contentful Paint: 2.6 s

Total Blocking Time: 10 ms

Speed Index: 2.7 s

Largest Contentful Paint: 4.7 s

Cumulative Layout Shift: 0,001

Accessibility: 100

Best Practices: 100

SEO: 90
