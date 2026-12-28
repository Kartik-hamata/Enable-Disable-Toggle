const body = document.querySelector('body');
const button = document.querySelector('.button');

button.addEventListener('click', () => {
    body.classList.toggle('task');
});


// If you want to add a Task, just remove the 'task' and add your task so that it can perform your task.