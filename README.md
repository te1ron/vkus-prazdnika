<h1 align="center">🎄 Вкус праздника</h1>

<p align="center">
  Интерактивное новогоднее меню из 24 рецептов
</p>

<p align="center">
  <a href="https://vkus-prazdnika.vercel.app/">
    <img src="https://img.shields.io/badge/Открыть_сайт-FFD580?style=for-the-badge&logo=vercel&logoColor=black" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel" />
</p>
<p align="center">
  <img src="./preview.png" width="100%" alt="Вкус праздника" />
</p>
Новогоднее меню из 24 рецептов. Выберите блюдо, укажите число гостей и готовьте по шагам. Для каждого рецепта в печенье спрятано своё предсказание.

## Что умеет сайт

- Ищет блюда по названию и продуктам в шести разделах меню.
- Пересчитывает количество ингредиентов на нужное число порций.
- Позволяет отмечать продукты и выполненные шаги, пока открыт рецепт.
- Сохраняет избранное в браузере.

На фоне идёт снег. Если быстро прокрутить страницу вниз, снежинки полетят вверх. Кнопка со снежинкой отключает анимацию.

## Локальный запуск

Понадобятся Node.js 24 и npm. Откройте терминал в папке с `package.json` и выполните две команды.

```sh
npm ci
npm run dev
```

Перейдите по ссылке, которую напечатает Vite. Обычно это `http://localhost:5173`. Чтобы остановить сервер, нажмите Ctrl+C.

## Сборка

```sh
npm run build
```

Откройте `dist/index.html` в браузере. Внутри уже есть рецепты, изображения и шрифты. Готовое меню работает без интернета.

## Технологии и материалы

Интерфейс написан на React и JavaScript. Стили написаны на CSS, а снежинки рисуются на Canvas. Vite и vite-plugin-singlefile собирают сайт в один HTML-файл.

Рецепты и предсказания собраны в [recipes.js](./recipes.js). Тексты и [иллюстрации](./images/) созданы с помощью ИИ. Температуры приготовления мяса и рыбы сверены с [таблицей FoodSafety.gov](https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures).

В проекте используются иконки Lucide и шрифты Lora и Manrope. Условия их использования приведены в [licenses.txt](./licenses.txt).
