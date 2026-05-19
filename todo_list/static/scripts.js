document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('todo-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');

    // 1. Функция рендеринга задачи
    const createTodoElement = (text, completed = false) => {
        const li = document.createElement('li');
        li.className = `todo-item ${completed ? 'completed' : ''}`;

        li.innerHTML = `
            <span>${text}</span>
            <div class="actions">
                <button class="complete-btn"><i class="fas fa-check"></i></button>
                <button class="delete-btn"><i class="fas fa-trash"></i></button>
            </div>
        `;

        // Кнопка "Выполнено"
        li.querySelector('.complete-btn').addEventListener('click', () => {
            li.classList.toggle('completed');
            // Здесь в будущем будет PATCH запрос к Django
        });

        // Кнопка "Удалить"
        li.querySelector('.delete-btn').addEventListener('click', () => {
            li.remove();
            // Здесь в будущем будет DELETE запрос к Django
        });

        return li;
    };

    // 2. Обработчик добавления
    const addTodo = () => {
        const text = input.value.trim();
        if (text) {
            const todo = createTodoElement(text);
            todoList.appendChild(todo);
            input.value = '';
            // Здесь в будущем будет POST запрос к Django
        }
    };

    addBtn.addEventListener('click', addTodo);

    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTodo();
    });
});