# Путешествие по Джангл

Готовый Vite-проект для GitHub Pages: интерактивная страница ресторана Jungle с выбором залов, сценариями визита, бронированием, промокодом и банкетными предложениями.

## Структура

```txt
jungle-journey-site/
  .github/workflows/deploy.yml
  public/
    loft.jpg
    orangery.jpg
    roof.jpg
  src/
    main.js
    style.css
  index.html
  package.json
  vite.config.js
```

## Как запустить онлайн в Vite / StackBlitz

1. Открой `vite.new/vanilla`.
2. Загрузи файлы из этого проекта.
3. В терминале выполни:

```bash
npm install
npm run dev
```

## Как запустить локально

```bash
npm install
npm run dev
```

## Как собрать

```bash
npm run build
```

Готовая версия появится в папке `dist`.

## Как опубликовать на GitHub Pages

1. Создай новый репозиторий на GitHub, например `jungle-journey-site`.
2. Загрузи все файлы из этого проекта в репозиторий.
3. Убедись, что основная ветка называется `main`.
4. Открой `Settings` → `Pages`.
5. В разделе `Build and deployment` выбери `Source: GitHub Actions`.
6. Перейди во вкладку `Actions` и дождись успешного workflow `Deploy to GitHub Pages`.
7. Ссылка на сайт появится в `Settings` → `Pages` и в результате workflow.

## Как заменить фото

Замени файлы в папке `public`, сохранив названия:

```txt
loft.jpg
orangery.jpg
roof.jpg
```

После этого сделай commit — GitHub Actions автоматически пересоберёт сайт.
