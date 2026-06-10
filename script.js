const quotes = [
    { text: "Ваше время ограничено, не тратьте его, проживая чужую жизнь.", author: "Стив Джобс" },
    { text: "Победа — это еще не все, все — это постоянное желание побеждать.", author: "Винс Ломбарди" },
    { text: "Лучший способ предсказать будущее — создать его.", author: "Питер Друкер" },
    { text: "Все наши мечты могут стать реальностью, если у нас хватит смелости идти до конца.", author: "Уолт Дисней" },
    { text: "Неудача — это просто возможность начать снова, но уже более мудро.", author: "Генри Форд" }
];

let lastIndex = -1;

const textElement = document.getElementById('text');
const authorElement = document.getElementById('author');
const btn = document.getElementById('new-quote');

function updateQuote() {
    // 1. Добавляем класс затухания
    textElement.classList.add('fade');
    authorElement.classList.add('fade');

    // Ждем 400мс (время transition в CSS), прежде чем менять текст
    setTimeout(() => {
        let randomIndex;
        
        do {
            randomIndex = Math.floor(Math.random() * quotes.length);
        } while (randomIndex === lastIndex);

        lastIndex = randomIndex;
        const { text, author } = quotes[randomIndex];

        textElement.textContent = text;
        authorElement.textContent = author;

        // 2. Убираем класс затухания, чтобы текст плавно появился
        textElement.classList.remove('fade');
        authorElement.classList.remove('fade');
    }, 400);
}

btn.addEventListener('click', updateQuote);
