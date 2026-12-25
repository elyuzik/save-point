# SAVE POINT — портфолио el

Учебный сайт-портфолио, в котором я собираю проекты, сделанные во время обучения фронтенду. Здесь можно посмотреть работы, потрогать анимации и скачать/посмотреть исходники.

**Автор:** [el](https://github.com/elyuzik)

## Проекты

Сейчас в портфолио четыре проекта:

| Проект | Что демонстрирует | Ссылка |
|---|---|---|
| **Сложно сосредоточиться** | JS, CSS, страница-исследование | [Открыть](https://elyuzik.github.io/slozhno-sosredotochitsya-fd/) |
| **Посмотри в окно** | HTML, CSS, формы и UI | [Открыть](https://elyuzik.github.io/posmotri-v-okno-fd/) |
| **Оно тебе надо** | HTML, CSS, вёрстка аукциона | [Открыть](https://elyuzik.github.io/ono-tebe-nado-fd/) |
| **Закрывающий тег** | HTML, CSS, вёрстка лендинга | [Открыть](https://elyuzik.github.io/zakrivayuschiy-teg-f/) |

## Скриншоты

![Десктопная версия](design/desktop.png)

![Мобильная версия](design/mobile.png)

## Что показывает сайт

- семантическую HTML-разметку и доступность;
- CSS-архитектуру с токенами, reset и базовыми стилями;
- адаптив от 390 до 1920 px;
- пиксельную чёрно-белую эстетику;
- анимации кнопок, карточек, тикера и появление секций;
- SVG-иконку дискеты и интерактивное сохранение через `localStorage`;
- переключение темы: светлая, тёмная и авто.

## Темы

По умолчанию открывается **светлая** тема. Кнопка в шапке переключает режимы по кругу:

1. **светлая** — белый фон, чёрный текст;
2. **тёмная** — тёмный фон, светлый текст;
3. **авто** — следует системной теме (`prefers-color-scheme`).

Выбор сохраняется в `localStorage` под ключом `save-point:theme`. При выборе «авто» тема меняется вместе с настройкой ОС без перезагрузки страницы.

Тёмная тема: `design/desktop-dark.png`, `design/mobile-dark.png`.

## Запуск

```bash
cd ~/Documents/save-point
python3 -m http.server 8000
# http://localhost:8000
```

Или просто открыть `index.html` в браузере — сайт работает без сборщика и зависимостей.

## Технологии

- HTML5, CSS3, ванильный JavaScript;
- Inter Variable и Press Start 2P;
- `IntersectionObserver`, `localStorage`, `prefers-color-scheme`;
- CSS-переменные, `clamp()`, Grid, Flexbox;
- SVG;
- FigCraft для дизайна.

## Структура

```text
save-point/
├── index.html
├── README.md
├── css/
│   ├── fonts.css
│   ├── tokens.css
│   ├── reset.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   ├── animations.css
│   └── style.css
├── fonts/
│   ├── Inter-Variable.woff2
│   └── PressStart2P-Regular.woff
├── svg/
│   ├── floppy.svg
│   └── sprite.svg
├── js/
│   ├── theme.js
│   ├── nav.js
│   ├── reveal.js
│   └── floppy.js
├── images/
│   ├── favicon.svg
│   └── works/
└── design/
    ├── save-point.figcraft
    ├── desktop.png
    └── mobile.png
```

## Дизайн

- `design/save-point.figcraft` — макет в FigCraft: Desktop, Mobile, Components, Notes, SVG.
- `design/desktop.png`, `design/mobile.png` — превью светлой темы.
- `design/desktop-dark.png`, `design/mobile-dark.png` — превью тёмной темы.

## Лицензия

Учебный проект. Исходный код открыт для изучения и практики.
