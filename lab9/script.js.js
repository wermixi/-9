
// Получаем элементы со страницы
const input = document.getElementById('taskInput');
const button = document.getElementById('addButton');
const list = document.getElementById('taskList');
const counter = document.getElementById('taskCounter');

// Функция обновления счетчика
function updateCounter() {
    counter.textContent = list.children.length;
}

// Функция добавления задачи
function addTask() {
    // Получаем текст из поля ввода
    const text = input.value.trim();
    
    // Проверяем, не пустой ли текст
    if (text === '') {
        alert('Введите текст задачи!');
        return;
    }
    
    // Создаем элемент li
    const li = document.createElement('li');
    
    // Добавляем текст в li
    li.textContent = text;
    
    // Создаем кнопку удаления
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Удалить';
    
    // Добавляем обработчик на кнопку удаления
    deleteBtn.onclick = function() {
        li.remove();
        updateCounter();
    };
    
    // Добавляем кнопку в li
    li.appendChild(deleteBtn);
    
    // Добавляем li в список
    list.appendChild(li);
    
    // Очищаем поле ввода
    input.value = '';
    
    // Обновляем счетчик
    updateCounter();
}

// Добавляем обработчик на кнопку "Добавить"
button.onclick = addTask;

// Добавляем обработчик на Enter
input.onkeypress = function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
};

// Инициализируем счетчик
updateCounter();