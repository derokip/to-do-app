const form = document.querySelector('form');
const input = document.querySelector('input');
const ul = document.querySelector('ul');

// Load saved todos from localStorage if they exist
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// Function to render all todos
const renderTodos = function() {
    ul.innerHTML = ''; // clear existing list

    todos.forEach(function(todo, index) {
        const li = document.createElement('li');

        // Text
        const span = document.createElement('span');
        span.textContent = todo.text;

        // Delete button
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete';
        delBtn.addEventListener('click', function(event) {
            event.stopPropagation(); // prevent toggling completed
            todos.splice(index, 1); // remove from array
            localStorage.setItem('todos', JSON.stringify(todos)); // update storage
            renderTodos(); // update DOM
        });

        // Toggle completed on click
        li.addEventListener('click', function() {
            todos[index].completed = !todos[index].completed;
            localStorage.setItem('todos', JSON.stringify(todos));
            renderTodos();
        });

        // Apply completed class if needed
        if (todo.completed) {
            li.classList.add('completed');
        }

        li.appendChild(span);
        li.appendChild(delBtn);
        ul.appendChild(li);
    });
};

// Initial render
renderTodos();

// Handle adding new todos
form.addEventListener('submit', function(event) {
    event.preventDefault();
    if (input.value.trim() === '') return; // ignore empty todos

    todos.push({ text: input.value, completed: false }); // add to array
    localStorage.setItem('todos', JSON.stringify(todos)); // save to storage
    input.value = ''; // clear input
    renderTodos(); // update DOM
});

