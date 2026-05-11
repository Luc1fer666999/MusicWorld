// scripts.js

// Функция для обработки кнопок
document.querySelectorAll('.nav-list li a').forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        console.log('Навигация:', link.textContent);
    });
});

// Открытие модального окна
document.querySelector('.open-modal').addEventListener('click', () => {
    document.getElementById('rightsModal').style.display = 'flex';
});

// Закрытие модального окна
document.querySelector('.close-modal').addEventListener('click', () => {
    document.getElementById('rightsModal').style.display = 'none';
});

