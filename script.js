let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";
    document.getElementById("taskCount").innerText = tasks.length;

    tasks.forEach((task, index) => {
        let li = document.createElement("li");
        li.innerHTML = task.name + 
        " <button>Delete</button>";

        if (task.completed) {
            li.style.textDecoration = "line-through";
        }

        li.onclick = () => {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        };

        li.querySelector("button").onclick = (e) => {
            e.stopPropagation();
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        };

        list.appendChild(li);
    });
}

function addTask() {
    let input = document.getElementById("taskInput");

    if (input.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({ name: input.value, completed: false });
    input.value = "";

    saveTasks();
    displayTasks();
}

displayTasks();