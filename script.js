// Находим элементы строго по ID из вашего index.html
const startBtn = document.getElementById('start');
const timeDisplay = document.getElementById('time');
const timeInput = document.getElementById('game-time');
const gameField = document.getElementById('game');
const timeHeader = document.getElementById('time-header');
const resultHeader = document.getElementById('result-header');
const resultDisplay = document.getElementById('result');

let gameInterval;
let timeLeft = 5;
let score = 0;
let isPlaying = false;

function updateTimerDisplay() {
    if (timeDisplay) {
        timeDisplay.textContent = timeLeft.toFixed(1);
    }
}

function startGame() {
    isPlaying = true;
    score = 0;
    
    // Показываем заголовок времени, скрываем прошлый результат
    timeHeader.classList.remove('hide');
    resultHeader.classList.add('hide');
    
    // Берем значение времени из инпута
    if (timeInput && timeInput.value) {
        timeLeft = parseFloat(timeInput.value);
    } else {
        timeLeft = 5.0;
    }
    
    if (timeInput) timeInput.disabled = true;
    
    // Скрываем кнопку "Начать" на время игры
    startBtn.classList.add('hide');
    
    updateTimerDisplay();
    renderBox(); // Создаем первый квадрат для клика

    // Таймер с шагом 100мс
    gameInterval = setInterval(() => {
        timeLeft -= 0.1;
        if (timeLeft <= 0) {
            endGame();
        } else {
            updateTimerDisplay();
        }
    }, 100);
}

function endGame() {
    clearInterval(gameInterval);
    isPlaying = false;
    
    // Очищаем игровое поле от квадратов
    gameField.innerHTML = '';
    
    // Выводим результат в предназначенный для этого тег
    if (resultDisplay) resultDisplay.textContent = score;
    
    // Переключаем заголовки (скрываем время, показываем результат)
    timeHeader.classList.add('hide');
    resultHeader.classList.remove('hide');
    
    // Возвращаем кнопку "Начать" и разблокируем инпут
    startBtn.classList.remove('hide');
    if (timeInput) timeInput.disabled = false;
}

// Функция генерации случайного кликабельного квадрата внутри поля #game
function renderBox() {
    gameField.innerHTML = ''; // Удаляем старый квадрат
    
    const box = document.createElement('div');
    
    // Простой случайный размер от 30 до 100px
    const boxSize = Math.floor(Math.random() * (100 - 30) + 30);
    // Ограничиваем позицию, чтобы кубик не вылезал за рамки поля 300x300
    const maxTop = 300 - boxSize;
    const maxLeft = 300 - boxSize;
    
    box.style.height = box.style.width = boxSize + 'px';
    box.style.position = 'absolute';
    box.style.backgroundColor = '#' + Math.floor(Math.random()*16777215).toString(16); // Случайный цвет
    box.style.top = Math.floor(Math.random() * maxTop) + 'px';
    box.style.left = Math.floor(Math.random() * maxLeft) + 'px';
    box.style.cursor = 'pointer';
    box.style.borderRadius = '5px';
    
    // Обработчик клика по самому квадрату
    box.addEventListener('click', () => {
        if (isPlaying) {
            score++;
            renderBox(); // Создаем новый квадрат при успешном клике
        }
    });
    
    gameField.appendChild(box);
}

// Кнопка запускает игру
startBtn.addEventListener('click', startGame);