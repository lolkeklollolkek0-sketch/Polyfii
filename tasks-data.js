const tasksData = {


    image: [

        {
            text: "Создай кнопку: оранжевый фон (#FF6B35), белый текст \"Заказать\", border-radius 12px, padding 12px 24px. Напиши CSS.",

            answers: [
                "background",
                "color",
                "border-radius"
            ]
        },


        {
            text: "Сделай 3 квадрата в ряд, которые делят ширину поровну. Цвета: красный, синий, зелёный. Высота 100px. Напиши CSS (подсказка: flexbox).",

            answers: [
                "display: flex",
                "flex: 1"
            ]
        },


        {
            text: "Создай круглый аватар 80px, фон — градиент (фиолетовый → розовый), внутри буква \"А\" белая по центру. Напиши HTML + CSS.",

            answers: [
                "border-radius: 50%",
                "background: linear-gradient"
            ]
        },


        {
            text: "Создай навигацию: 4 ссылки в ряд, расстояние 20px, шрифт Arial 16px, белый текст. Напиши HTML + CSS.",

            answers: [
                "display: flex",
                "gap"
            ]
        },


        {
            text: "Создай карточку: серый квадрат 200x200, под ним заголовок и цена. Всё в рамке с тенью. Напиши HTML + CSS.",

            answers: [
                "box-shadow",
                "border"
            ]
        }

    ],





    story: [

        {
            text: "Ты фрилансер. Кофейня просит кнопку, при нажатии на которую появляется \"Спасибо за заказ!\". Напиши HTML + JS.",

            answers: [
                "onclick",
                "style.display = 'block'"
            ]
        },


        {
            text: "Фотограф прислал картинку 1200px. Она ломает мобильную вёрстку. Напиши CSS, чтобы картинка не вылезала.",

            answers: [
                "max-width: 100%"
            ]
        },


        {
            text: "Сделай три колонки: Дизайн, Вёрстка, SEO. У каждой иконка, заголовок, описание. Напиши HTML + CSS (flexbox).",

            answers: [
                "display: flex",
                "justify-content"
            ]
        },


        {
            text: "При наведении на фото оно плавно увеличивается. Напиши CSS.",

            answers: [
                "transform: scale",
                "transition"
            ]
        },


        {
            text: "На чёрном фоне текст нечитаемый. Напиши правильный цвет для текста.",

            answers: [
                "#fff",
                "white"
            ]
        }

    ],





    bug: [

        {
            text: "Дан код: <a href=\"https://site.com\"Ссылка</a>. Ссылка не работает. Исправь.",

            answers: [
                "<a href=\"https://site.com\">Ссылка</a>"
            ]
        },


        {
            text: "CSS: .btn { color: red; }, но текст не красный. HTML: <div class=\"bttn\">OK</div>. Исправь.",

            answers: [
                "class=\"btn\""
            ]
        },


        {
            text: "JS ищет getElementById(\"btn\"), а в HTML <button class=\"btn\">OK</button>. Исправь.",

            answers: [
                "id=\"btn\""
            ]
        },


        {
            text: "<img src=\"photo.jpg\" — картинки нет. Исправь.",

            answers: [
                ">"
            ]
        },


        {
            text: "CSS: p { color: red; }, но текст чёрный. HTML: <p style=\"color: black\">Текст</p>. Почему?",

            answers: [
                "встроенный стиль сильнее"
            ]
        }

    ]

};