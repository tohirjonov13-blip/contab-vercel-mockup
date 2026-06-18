# Contab Client — Vercel Style Guide

> Документ для разработчика. Описывает все стилистические изменения относительно текущего интерфейса `client.contab.uz`, чтобы команда смогла применить их в основном репозитории (React + Tailwind + Vite).

---

## 1. Что было сделано на верхнем уровне

Исходные страницы — сохранённые снапшоты SPA `client.contab.uz` (Vite-сборка с Tailwind v4). Мы:

1. **Делокализовали** их (вырезали JS-бандл и удалённые ссылки) — мокапы работают полностью offline.
2. **Накатили дизайн-слой поверх Tailwind** через CSS-переменные и `!important`-оверрайды, не правя сам бандл.
3. Содержимое нескольких страниц расширили **демо-данными** (тикеты, операции, статусы), чтобы было что показывать.
4. Связали страницы между собой (Home → Tickets → ticket inside, Tickets → new ticket / template picker / template).

Итоговая стилистика — **Vercel-like**: чистый бело-бежевый интерфейс, sharp 6–12px радиусы, монохром с **лаймовым** primary-CTA, цветовое кодирование статусов, sticky sidebar-rail слева.

---

## 2. Архитектура стилей

```
HTML страница
 └── <link rel="stylesheet" href="./<page>_files/index-DtN6yGrf.css">   ← Tailwind v4 бандл от Contab (не трогаем)
 └── <link rel="stylesheet" href="./assets/knopka-theme.css">           ← Layer 1: системные токены, базовые правила
 └── <link rel="stylesheet" href="./assets/theme-vercel.css">           ← Layer 2: финальный Vercel-стиль
 <html lang="ru" data-theme="light" data-theme-variant="vercel">         ← scope для Layer 2
```

- **Layer 1 (`knopka-theme.css`)** — задаёт CSS-переменные (`--bg`, `--card`, `--fg`, `--badge-*` и т.д.), которые использует исходный бандл, плюс общие визуальные правила (скроллбар, типографика, сайдбар-каркас, скругления, кнопки).
- **Layer 2 (`theme-vercel.css`)** — заскоупленный через `html[data-theme-variant="vercel"]` слой, который перекрашивает токены и переопределяет компоненты в Vercel-эстетику. Именно здесь сосредоточена финальная стилизация.

**Для интеграции в основной репозиторий** разработчику нужно перенести содержимое Layer 2 в основной CSS (или Tailwind config + globals), сняв scope-префикс `[data-theme-variant="vercel"]` — он нужен только в мокапе, где мы держим параллельно несколько вариантов.

---

## 3. Дизайн-токены (CSS variables)

Все ниже — в `:root[data-theme-variant="vercel"]` в `theme-vercel.css`. Перекрашивают переменные, которые исходный бандл уже использует.

### Surface
| Переменная | Значение | Применение |
|---|---|---|
| `--bg` | `#ffffff` | Основной фон страницы |
| `--bg-soft` | `#fafafa` | Hover-плашки, иконки счётчиков |
| `--card` | `#ffffff` | Карточки/секции |
| `--card-alt` | `#fafafa` | Вторичные карточки |

### Text
| Переменная | Значение | Применение |
|---|---|---|
| `--fg` | `#000000` | Основной текст |
| `--muted` | `#666666` | Подсказки, лейблы |
| `--whisper` | `#a3a3a3` | Plaсeholder, мета |

### Accents
| Переменная | Значение | Применение |
|---|---|---|
| `--accent` | `#000000` | Чёрный — кнопки `.btn-primary` *в базе* (переопределяется на лайм ниже) |
| `--teal` | `#007aff` | iOS-blue для подсветок |
| `--coral` | `#ee0000` | Ошибки/уведомления |
| `--amber` | `#f5a623` | Предупреждения |
| `--plum` | `#7928ca` | Дополнительный акцент |

### Lines / states
| Переменная | Значение | Применение |
|---|---|---|
| `--border` | `#eaeaea` | Основные рамки |
| `--border-soft` | `#f0f0f0` | Лёгкие разделители |
| `--hover` | `#fafafa` | Hover-фон |
| `--active` | `#f0f0f0` | Активные состояния |
| `--ring` | `rgba(0,0,0,0.18)` | Focus-ring |

### Radii
| Переменная | Значение |
|---|---|
| `--r-sm` | `5px` |
| `--r-md` | `6px` |
| `--r-lg` | `8px` |
| `--r-xl` | `12px` |
| `--r-pill` | `999px` |

### Shadows
| Переменная | Значение |
|---|---|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,.04)` |
| `--shadow-md` | `0 4px 14px rgba(0,0,0,.06)` |
| `--shadow-lg` | `0 12px 32px rgba(0,0,0,.1)` |

### Status badges (вид и используемые цвета)
| Статус | bg | fg | Применение |
|---|---|---|---|
| default (`--badge-default-*`) | `#f0f0f0` | `#000000` | Нейтральный |
| new (`--badge-new-*`) | `#d6e8ff` | `#003c92` | «Открыт», «Новый» — мягкий синий |
| done (`--badge-done-*`) | `#d3f3df` | `#006936` | «Выполнен», «Подписан» — мятный зелёный |
| in-progress (`--badge-inprogress-*`) | `#fff3d6` | `#7a5300` | «В работе», «На уточнении», «Ожидает» — янтарный |
| canceled (`--badge-canceled-*`) | `#fdd5d5` | `#7a0000` | «Отменён», «Отказ от подписи» — мягкий коралл |

Эти 5 наборов покрывают все смысловые статусы интерфейса.

---

## 4. Типографика

```css
font-family: "Geist", "Inter", -apple-system, BlinkMacSystemFont,
             "Helvetica Neue", Arial, sans-serif;
letter-spacing: -0.011em;
font-feature-settings: "cv11", "ss03";
```

**Заголовки H1–H4:**
- `font-weight: 700`
- `letter-spacing: -0.028em`
- H1.text-2xl → `font-size: 28px`

**Числовые ячейки (`.text-2xl`, `text-right`)** — `font-variant-numeric: tabular-nums` (моноширинные цифры, фирменный Vercel-приём для таблиц/счётчиков).

**Замечание:** в репозитории команда может выбрать Geist или Inter официально, чтобы не зависеть от системного фоллбэка.

---

## 5. Сайдбар

```
Структура:
┌──────────────────────┐
│ ● Contab             │   ← лайм-точка + лого
│   Клиентский кабинет │
├──────────────────────┤
│ 🏠 Главная (active)  │   ← светло-серая плашка
│ 🎫 Тикеты            │
│ 📄 Documents         │
│ ...                  │
└──────────────────────┘
```

```css
aside {
  position: sticky;
  top: 0;
  height: 100dvh;
  width: 230px;
  padding: 16px 12px;
  background: #ffffff;
  border-right: 1px solid #eaeaea;
}
```

- **Лого** (`./assets/contab-logo.png`) — серифный «Contab», 22px высоты, `object-fit: contain`.
- **Лаймовая точка** (`#a3e635`, halo `rgba(163, 230, 53, 0.18)`) перед лого через `::before` на `.font-semibold` — единственная фирменная подсветка, держит брендовую узнаваемость.
- **Активный пункт меню** — `background: #fafafa`, `color: #000`, `font-weight: 600`, без полоски-индикатора, без shadow.
- **Hover** — `background: #fafafa`.

---

## 6. Кнопки

### Secondary (`.btn`)
```css
border-radius: 6px;
padding: 7px 14px;
background: #ffffff;
color: #000000;
border: 1px solid #eaeaea;
font-weight: 500;
font-size: 13px;
```
Hover: `background: #fafafa`, `border-color: #cccccc`.

### Primary CTA (`.btn-primary`) — **лаймовая, инвертированная схема**
```css
background: #d9f99d;            /* lime-200 — мягкая по умолчанию */
color: #000000;
border: 1px solid transparent;
font-weight: 600;
box-shadow: 0 1px 0 rgba(0,0,0,.04), 0 4px 12px rgba(190,242,100,.28);
```
**Hover** — становится ярче (как будто «зажигается»):
```css
background: #a3e635;            /* lime-400 — основной бренд-зелёный */
box-shadow: 0 1px 0 rgba(0,0,0,.04), 0 8px 20px rgba(163,230,53,.45);
```

Применяется ко всем primary-кнопкам единообразно: «+ Новый тикет», «Создать тикет», «Отправить» внутри тикета.

---

## 7. Status-бейджи (Tickets, Home, Didox)

**Markup (используется по всем страницам):**
```html
<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium"
      style="background-color: var(--badge-new-bg);
             color: var(--badge-new-fg);">Открыт</span>
```

**Vercel override:** все статус-бейджи переопределены на:
```css
border-radius: 12px;        /* мягкий сквиркл вместо pill */
font-size: 12px;
font-weight: 500;
padding: 4px 11px;
```

В Didox статусы используют класс `.pill` (а не inline-style). Они тоже получают `border-radius: 12px`. Цвет задаётся через модификаторы:
- `.pill--ok` → done-палитра (зелёный)
- `.pill--pending` → in-progress (янтарь)
- `.pill--reject` → canceled (коралл)

---

## 8. Таблицы

```css
thead th {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #666;
  font-weight: 500;
  background: #fafafa;
}
tbody tr:hover { background: #fafafa; }
```

**Колонка с длинным контентом (Didox → «Документ»):**
```css
td { width: 200px; max-width: 200px; }
.cell-content {
  word-break: break-word;
  overflow-wrap: anywhere;
  white-space: normal;
}
```
И на `<th>` — `style="width: 200px"`. Это устраняет горизонтальный скролл при длинных названиях.

---

## 9. Inputs / textarea / select

```css
border-radius: 6px;
padding: 7px 12px;
font-size: 14px;
background: #ffffff;
border: 1px solid #eaeaea;
```
Focus:
```css
border-color: #000;
box-shadow: 0 0 0 3px rgba(0,0,0,0.18);
```

---

## 10. Чат-пузыри (ticket inside.html)

**Исходящие** (`justify-end`, `bg-[var(--accent)]`):
```css
background: #0070f3;          /* Vercel blue */
color: #ffffff;
border-radius: 18px;
box-shadow: 0 1px 0 rgba(0,112,243,.14), 0 6px 16px rgba(0,112,243,.22);
```
Прикреплённые файлы внутри — `rgba(255,255,255,0.18)` (полупрозрачно-белая плашка).

**Входящие** (`justify-start`, `bg-[var(--card)]`):
```css
background: #f4f4f5;
border: none;
border-radius: 18px;
```
- Имя автора (`.text-xs.font-medium.text-muted`) — **синий жирный** `#0070f3`.
- Метка времени (`.text-[10px].text-muted`) — светло-серая `#9ca3af`.

---

## 11. Прогресс-бар (ticket inside → сайдбар «Прогресс N%»)

```css
.track {                       /* h-1.5 rounded-full bg-[var(--hover)] */
  background: #f1f1f3;
  height: 8px;
  border-radius: 999px;
}
.fill {                        /* h-full bg-[var(--accent)] */
  background: #22c55e;         /* green-500 — единый ровный тон */
  border-radius: 999px;
  box-shadow: 0 0 0 1px rgba(34,197,94,.12);
}
```

---

## 12. Templates picker (ticket template choose.html)

Полностью перерисованная страница. Структура:

```html
<main>
  <div class="tt-wrap">
    <div class="tt-top">
      <a class="tt-back" href="…">← Назад</a>
      <div class="tt-titles">
        <h1>Шаблоны тикетов</h1>
        <p>11 категорий · 36 шаблонов</p>
      </div>
    </div>
    <div class="tt-grid">
      <article class="tt-card" style="--cat:#00a0eb; --cat-bg:#dff0fb;">
        <header class="tt-card-head">
          <span class="tt-card-icon"><svg>…</svg></span>
          <h3 class="tt-card-title">Название</h3>
          <span class="tt-card-count">5</span>
        </header>
        <div class="tt-card-list">
          <a class="tt-item" href="#">
            <span class="tt-item-dot"></span>
            <span>Шаблон 1</span>
          </a>
        </div>
      </article>
      <!-- ещё 10 категорий -->
    </div>
  </div>
</main>
```

**Особенности:**
- Сетка — `columns: 4` (CSS multi-column, не grid). На `<1280px` → 3 колонки, `<900px` → 2, `<600px` → 1.
- Категорий — 11, шаблонов внутри — 36. Каждая категория имеет свой цвет через `--cat` и `--cat-bg`. **Применяется только к иконке** (для минимализма) — заголовок, счётчик и список остаются в нейтральной палитре.
- На hover-карточки иконка делает `scale(1.06)`.
- На hover пункта (`.tt-item`) — фон `#fafafa`, текст и точка синие (Vercel accent).
- Высота `<main>` зафиксирована через `overflow:hidden` — вся сетка помещается в один экран без скролла на десктопе.

CSS для блока — **встроен в саму страницу** (`<style>` внутри `<main>`), чтобы не дробить тему.

---

## 13. Изменения по страницам

### Home — `Contab Client.html`
- **Body**: `<body data-page="home">` → Vercel применяет светло-бежевый фон `#faf6ec` только для этой страницы (отличает «домашнюю» от остальных).
- **3 счётчика-метрики** (color hardcoded inline):
  - «Открытых тикетов: 1» → `style="color: #15803d"` (green-700, deeper)
  - «Ждут вашего ответа: 0» → `style="color: #eab308"` (yellow-500)
  - «Непрочитанных: 0» → `style="color: #60a5fa"` (blue-400)
- **Список «Последние тикеты»** — 5 элементов с разнообразными статусами (sample data):
  - #17 Заявка по шаблону — `Открыт` (new/blue)
  - #16 Уточнение по акту сверки — `В работе` (inprogress/amber)
  - #15 Подготовка УПД — `Выполнен` (done/green)
  - #14 Сверка остатков на складе — `На уточнении` (inprogress)
  - #13 Доплата по налогам — `Отменён` (canceled/coral)
- **Связь:** `#17 → ./ticket inside.html`.

### Tickets — `Contab Client 2.html`
- Те же 5 тикетов, но в табличной форме с колонками: Тикет, Статус, Категория/Тип, Новые, Срок, Создан.
- Колонка «Новые» — pill-счётчик коралловым `var(--coral)` `#ee0000`.
- **Кнопки сверху:**
  - `<a class="btn" href="./ticket template choose.html">По шаблону</a>`
  - `<a class="btn btn-primary" href="./new ticket.html">+ Новый тикет</a>`
- Найдено: `5`.

### Ticket inside — `ticket inside.html`
- Статус «Открыт» использует `var(--badge-new-*)` (синий), не default-gray.
- Чат-пузыри стилизованы (раздел 10).
- Кнопка «Отправить» — primary lime (раздел 6).
- Прогресс-бар — зелёный (раздел 11).
- Кнопка `disabled=""` снята с «Отправить» — рендерится в полную силу.

### New ticket — `new ticket.html`
- Кнопка `<button class="btn btn-primary">Создать тикет</button>` — атрибут `disabled=""` снят.

### Templates picker — `ticket template choose.html`
- Полностью переписанный `<main>` (раздел 12).

### Didox — `didox.html`
- Раньше — 50 строк, у 47 статус «Подписан». **Диверсифицировал** на 11 строках:
  - 37 × `pill pill--ok` (Подписан)
  - 9 × `pill pill--pending` (Ожидает вашей подписи)
  - 4 × `pill pill--reject` (Отказ от подписи)
- На `<table>` снят `style="min-width: 900px"` — таблица больше не вызывает горизонтальный скролл.
- Колонка «Документ» (`<th>` + `<td>`) зафиксирована на `200px` с word-wrap внутри.
- Кнопки-действия в строках (Согласовать/Отклонить) перекрашены с Tailwind `text-emerald-600`/`text-rose-600` на бренд-цвета (`--badge-done-fg` / `--coral`).

### Finance — `finance.html`
- Жёлтая полоса-предупреждение «Это не итог за период» (раньше невидимая из-за `bg-amber-50/60`) — теперь `#fff5e0` фон + `#f6d589` border + `#6b4500` текст + круглая иконка «i».
- 8 операций (4 поступления, 4 списания) с цветными суммами:
  - Приходы (мятный `--badge-done-fg`)
  - Расходы (коралл `--coral`)
- 3 счётчика сверху — Поступления/Списания/Сальдо — окрашены и с реальными суммами.
- Пагинация: «8 операций · стр. 1 из 1».

### Documents, Profile
- Без структурных правок, только применяется глобальный стиль.

---

## 14. Lime-точка в сайдбаре

Единственный фирменный цвет на нейтральном бэкграунде:

```css
aside > div:first-child .font-semibold::before {
  content: "";
  width: 7px; height: 7px;
  border-radius: 999px;
  background: #a3e635;
  box-shadow: 0 0 0 3px rgba(163, 230, 53, 0.18);
}
```

Тот же цвет используется в primary-кнопке default-state.

---

## 15. Структура файлов

```
clients/
├── index.html                          # хаб со ссылками на все мокапы
├── Contab Client.html                  # Home
├── Contab Client 2.html                # Tickets
├── new ticket.html                     # Форма нового тикета
├── ticket inside.html                  # Карточка тикета #17
├── ticket template choose.html         # Выбор шаблона тикета (грид категорий)
├── ticket template.html                # Конкретный шаблон
├── didox.html                          # Documents (ЭДО Didox)
├── documents.html                      # Другие документы
├── finance.html                        # Финансы
├── profile.html                        # Профиль
│
├── assets/
│   ├── knopka-theme.css                # Layer 1: токены и базовые правила
│   ├── theme-vercel.css                # Layer 2: финальный Vercel-стиль
│   ├── contab-logo.png                 # Серифный лого для сайдбара
│   └── fonts/                          # Опциональные fонты (Manrope/Onest — не используются в финальном Vercel)
│
└── *_files/                            # Оригинальные ассеты бандла (index-*.js, index-*.css, Лого_1.png)
```

---

## 16. Перенос в основной репозиторий

Команде нужно:

1. **Скопировать палитру** из `:root[data-theme-variant="vercel"]` блока `theme-vercel.css` в свой `:root` (или Tailwind config tokens). Снять scope.
2. **Скопировать правила** из `theme-vercel.css` в основной CSS, заменив селектор `[data-theme-variant="vercel"] X` на просто `X`. Большинство правил используют `!important` чтобы перебить Tailwind utility-классы — в основной кодовой базе можно отказаться от `!important`, если переделать классы напрямую.
3. **Шрифт**: добавить Geist (или Inter) в проект — официально, через `@fontsource/geist-sans` или CDN.
4. **Primary CTA**: обновить `.btn-primary` (или React-компонент `<Button variant="primary">`) — лайм с инвертированным hover.
5. **Status badges**: компонент должен принимать prop `variant: "default" | "new" | "done" | "inprogress" | "canceled"` и применять соответствующий `--badge-*-bg/fg`.
6. **Sidebar**: лого PNG (`assets/contab-logo.png`) добавить в репо, обернуть лаймовую точку через CSS `::before` на родителе.
7. **ticket inside**: чат-пузыри получают цвет в зависимости от направления (outgoing/incoming).
8. **Templates picker**: новая страница с per-category цветом — переменные `--cat`/`--cat-bg` прокидываются inline-style.

---

## 17. Что мы НЕ меняли

- HTML-структура страниц — сохранена как есть из бандла.
- Tailwind v4-классы — не переделывали, только перебивали через CSS.
- JS-логика — её нет в мокапах (бандл удалён). Вся интерактивность будет реализована командой в основном репозитории.
- Не правили иконки SVG, не лезли в SVG-пути.

---

## 18. Запуск локально

```bash
cd /Users/macbook/Documents/clients
python3 -m http.server 8000
open http://localhost:8000/
```

Хаб со ссылками на все мокапы — `index.html`.
