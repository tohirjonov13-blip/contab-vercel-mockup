# Contab Client — Vercel UI Mockup

Статические HTML-мокапы клиентского кабинета **client.contab.uz** в стилистике **Vercel-like**. Используются для согласования визуала перед интеграцией в основной React-репозиторий.

## Запуск локально

```bash
python3 -m http.server 8000
```

Открыть [http://localhost:8000/](http://localhost:8000/) — попадёшь на хаб со ссылками на все страницы.

## Страницы

| URL | Назначение |
|---|---|
| `Contab Client.html` | Главная (Home) |
| `Contab Client 2.html` | Список тикетов |
| `new ticket.html` | Форма нового тикета |
| `ticket inside.html` | Карточка тикета #17 (чат) |
| `ticket template choose.html` | Сетка категорий шаблонов |
| `ticket template.html` | Конкретный шаблон |
| `didox.html` | ЭДО Didox (документооборот) |
| `documents.html` | Документы |
| `finance.html` | Финансы |
| `profile.html` | Профиль |

## Документация по стилям

Полное описание дизайн-системы, токенов, оверрайдов и инструкций для разработчика — в [`STYLE_GUIDE.md`](./STYLE_GUIDE.md).

## Стек

- HTML-снапшоты сохранённой Vite-сборки (Tailwind v4 + custom CSS).
- Двухслойная стилистика поверх бандла:
  - [`assets/knopka-theme.css`](./assets/knopka-theme.css) — базовый слой (CSS-переменные, общая система).
  - [`assets/theme-vercel.css`](./assets/theme-vercel.css) — финальный Vercel-стиль (заскоупленный через `[data-theme-variant="vercel"]`).
- Лого: [`assets/contab-logo.png`](./assets/contab-logo.png).
- JS-бандл вырезан — мокапы работают полностью offline, не требуют backend.
