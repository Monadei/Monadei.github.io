# Артемий Сафронов — личный сайт

Статический сайт-портфолио: крупная типографика, бумажный фон, чёрный текст и красный акцент. Без сборки, фреймворков, шрифтов из интернета и трекеров.

**Сайт:** [monadei.github.io](https://monadei.github.io/)

## Структура

```
monadei-site/
├── index.html          — главная: о себе, проекты, принципы, контакты
├── projects.html       — шесть проектов подробно
├── 404.html            — страница ошибки с ASCII-чёрной дырой
├── style.css           — все стили и адаптив
├── script.js           — меню, появление блоков, копирование почты, анимация
├── assets/             — аватар, скриншоты WebP, логотип, OG-картинка
├── demo/
│   └── black-hole.html — автономное демо Гаргантюа (WebGL + ASCII)
├── robots.txt          — разрешает индексацию и указывает sitemap
├── sitemap.xml         — карта сайта для поисковиков
├── .nojekyll           — отключает обработку Jekyll на GitHub Pages
└── README.md
```

## Локальный запуск

Сайт открывается двойным кликом по `index.html`. Для проверки ссылок и демо удобнее локальный сервер:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Затем открыть `http://127.0.0.1:8765/`.

## Публикация на GitHub Pages

Сайт рассчитан на адрес `https://monadei.github.io/`. Для этого нужен репозиторий с именем `Monadei.github.io`.

```powershell
cd monadei-site
git init
git add .
git commit -m "Personal site"
gh repo create Monadei.github.io --public --source=. --remote=origin --push
```

После первого пуша:

1. Открыть `https://github.com/Monadei/Monadei.github.io/settings/pages`.
2. В разделе **Build and deployment** выбрать **Deploy from a branch**.
3. Указать ветку `main` и папку `/ (root)`, сохранить.
4. Через минуту сайт будет доступен по адресу `https://monadei.github.io/`.

Если репозиторий уже создан, достаточно:

```powershell
git remote add origin https://github.com/Monadei/Monadei.github.io.git
git push -u origin main
```

### Метатеги

В `index.html` и `projects.html` уже указаны абсолютные `og:image`, `og:url` и `canonical` для адреса `https://monadei.github.io/`. Если сайт переедет на другой домен, замените эти адреса.

## Что внутри

- **Lumen** — музыкальный плеер для Android, Windows и Linux.
- **Monade OS** — руководство по Linux на 340+ страниц.
- **moon** — форум о Linux, играх, кино и технике.
- **Scol** — офлайн-заметки со связями и графом.
- **Гаргантюа** — чёрная дыра из ASCII-символов на WebGL.
- **Мастерская** — лендинг ремонта обуви в Пензе.

Демо `demo/black-hole.html` — самостоятельный файл: его можно скачать и открыть без сайта.

## Контакты

- GitHub: [github.com/Monadei](https://github.com/Monadei)
- Почта: [artemsafronov972@gmail.com](mailto:artemsafronov972@gmail.com)
