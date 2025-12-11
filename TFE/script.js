// Carrega as tarefas existentes
document.addEventListener("DOMContentLoaded", loadTasks);

const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Adiciona tarefa
addBtn.addEventListener("click", () => {
    if (input.value.trim() === "") return alert("Digite algo!");
    addTask(input.value);
    input.value = "";
});

// Salva e cria item na tela
function addTask(text) {
    const li = document.createElement("li");
    li.innerHTML = `
        <span>${text}</span>
        <span class="delete">✖</span>
    `;

    li.querySelector(".delete").addEventListener("click", () => {
        li.remove();
        saveTasks();
    });

    taskList.appendChild(li);
    saveTasks();
}

// Salva no localStorage
function saveTasks() {
    const tasks = [];
    document.querySelectorAll("li span:first-child").forEach(span => {
        tasks.push(span.textContent);
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Carrega do localStorage
function loadTasks() {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    saved.forEach(t => addTask(t));
}
