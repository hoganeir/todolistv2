console.log('hello world')

const todoForm = document.getElementById('todoForm')
const taskInput = document.getElementById("taskInput");
const todoList = document.getElementById("todoList");
const doneList = document.getElementById("doneList");

let state = [];

async function getTodos() {
    const response = await fetch(`/api/todos`, {
        method: "GET",
        headers: { "Content-Type": "application/json" }
    });
    const data = await response.json();
    state = data;
    render();
}

//render based on state
function render() {
    console.log('rendertodos')
    //clear lists
    todoList.innerHTML = '';
    doneList.innerHTML = '';

    state.forEach(todoItem => {
        const todo = document.createElement("li");
        todo.dataset.id = todoItem.id;
        todo.classList.add('todo-item')

        //use input value to be the todo text
        todo.textContent = todoItem.text;

        // create button div for buttons to go in
        const buttonDiv = document.createElement('div');
        buttonDiv.classList.add('todo-buttons');

        //create toggle button for done/undo functions
        const toggleButton = document.createElement('button');
        toggleButton.classList.add('btn', 'btn-default', 'btn-xs');
        toggleButton.id = 'toggleButton'

        //if else for completed in state to toggle undo/done
        if (todoItem.completed) {
            toggleButton.textContent = 'Undo';
        } else {
            toggleButton.textContent = 'Done';
        }

        //function for click on toggle button if else for todo and done moving between todo an done
        toggleButton.addEventListener('click', async () => {

            const updatedTodo = { ...todoItem, completed: !todoItem.completed };
            const response = await fetch(`/api/todos/${todoItem.id}`, {
                method: 'PUT',
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedTodo)
            })
            if (response.ok) {
                await getTodos();
            }
        })

        //add toggle button to buttondiv
        buttonDiv.appendChild(toggleButton);

        //create delete button 
        const deleteButton = document.createElement('button');
        deleteButton.classList.add('btn', 'btn-default', 'btn-xs');
        deleteButton.textContent = 'Delete';
        deleteButton.id = 'deleteButton'
        // deleteButton.classList.add('delete-button');
        //event listener for todo removal
        deleteButton.addEventListener('click', async () => {
            console.log('delete')
            const response = await fetch(`/api/todos/${todo.dataset.id}`, {
                method: "DELETE"
            });

            if (response.ok) {
                await getTodos();
            }
        })

        //add delete button to button div
        buttonDiv.appendChild(deleteButton);
        // add buttondiv to todo 
        todo.appendChild(buttonDiv);
        // add todo to todo list or done list based on completed
        if (todoItem.completed) {
            doneList.appendChild(todo);
        } else {
            todoList.appendChild(todo);
        }
    });
};

//new todo from input
async function createTodo() {
    const taskText = taskInput.value;

    const newTodo = {
        text: taskText,
        completed: false
    }

    const response = await fetch(`/api/todos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTodo)
    });
    if (response.ok) {
        taskInput.value = '';
        await getTodos();
    }
}

//event listener for submit button to prevent default action and run createTodo function
document.querySelector('#todoForm').addEventListener('submit', (e) => {
    e.preventDefault();

    createTodo();
})

//event listener to clear all tasks
document.querySelector('#clearButton').addEventListener('click', (e) => {
    todoList.innerHTML = '';
    doneList.innerHTML = '';
    state = [];
})

//event listener to load todos upon DOM loading
document.addEventListener('DOMContentLoaded', getTodos)



//variables in global scope
// functions
// eventlisteners