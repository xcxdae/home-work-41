# Домашнє завдання 41 - Хуки: use, useActionState, useFormStatus, useOptimistic

## Опис

У проєкті створено компонент `MessageComponent`, який використовує хук `use()` для отримання даних з Promise.

### Реалізовано:

- створення Promise із затримкою через `setTimeout`
- передача Promise у компонент через props
- використання хука `use()` для отримання значення Promise
- відображення fallback через `Suspense` під час завантаження

## Структура проєкту

my-react-app/
├── src/
│ ├── components/
│ │ └── MessageComponent.jsx
│ ├── App.jsx
│ ├── main.jsx
│ └── index.css
├── public/
├── package.json
└── README.md

## Запуск проєкту

```bash
npm install
npm run dev
```
