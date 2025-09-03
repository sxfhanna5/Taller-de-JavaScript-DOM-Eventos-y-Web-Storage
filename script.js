// Seleccionamos los elementos principales del DOM
const taskInput = document.getElementById("task-input"); 
const addTaskBtn = document.getElementById("add-task-btn"); 
const taskList = document.getElementById("task-list"); 

// Función para crear una nueva tarea en el DOM
function createTaskElement(taskText) {
   
    const li = document.createElement("li");
    li.classList.add("task-item");
    li.textContent = taskText;

    // crear botón eliminar
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Eliminar";
    deleteBtn.classList.add("delete-btn");

    // evento para borrar la tarea
    deleteBtn.addEventListener("click", function () {
        li.remove(); 
        saveTasks(); 
    });

    // agregamos el botón al li
    li.appendChild(deleteBtn);

    // agregamos el li a la lista principal
    taskList.appendChild(li);

    // guardamos después de crear
    saveTasks();
}

// Función para guardar las tareas en localStorage
function saveTasks() {
    const tasks = []; 
    const items = document.querySelectorAll(".task-item"); 

    items.forEach(function (item) {
        // el texto de la tarea es lo primero (sin el botón)
        const taskText = item.childNodes[0].textContent;
        tasks.push(taskText);
    });

    // convertimos el arreglo a string y lo guardamos
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Función para cargar las tareas guardadas al iniciar
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")); 

    if (tasks) {
        tasks.forEach(function (task) {
            createTaskElement(task); 
        });
    }
}

// Evento de click en el botón agregar
addTaskBtn.addEventListener("click", function () {
    const taskText = taskInput.value.trim(); 

    if (taskText !== "") {
        createTaskElement(taskText); 
        taskInput.value = ""; 
    }
});

// Cargamos las tareas al inicio
loadTasks();
