let taskData = {}


const todo = document.getElementById("todo");

const progress = document.getElementById("progress");

const done = document.getElementById("done");

const navBtn = document.getElementById("addTask");
const bg = document.querySelector(".bg");
const model = document.querySelector(".model");



const columns = [todo, progress, done];

if (localStorage.getItem("tasks")) {
    const data = JSON.parse(localStorage.getItem("tasks"));

    for (const col in data) {
        const column = document.querySelector(`#${col}`);

        data[col].forEach(task => {
            addTask(task.title, task.desc, task.date, column)
        })
    }
}

updateCount(todo);
updateCount(progress);
updateCount(done)




let draggedItem = null;



function makeDraggable(task) {
    task.addEventListener("dragstart", () => {
        draggedItem = task;
    });
}

const tasks = document.querySelectorAll(".task");
tasks.forEach(makeDraggable);



function addEventListenerOnColumn(column) {
    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");
    })

    column.addEventListener("dragleave", (e) => {
        e.preventDefault();
        column.classList.remove("hover-over");
    })

    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    })

    column.addEventListener("drop", (e) => {

        e.preventDefault();
        column.appendChild(draggedItem);
        column.classList.remove("hover-over")

        //JSON FORMAT DATA


        columns.forEach((col) => {
            const tasks = col.querySelectorAll(".task")
            taskData[col.id] = Array.from(tasks).map((task) => {
                return {
                    title: task.querySelector("h2").innerText,
                    desc: task.querySelector(".desc").innerText,
                    date: task.querySelector(".date").innerText,

                }
            })

            localStorage.setItem("tasks", JSON.stringify(taskData));
        })


        updateCount(todo);
        updateCount(progress);
        updateCount(done)

    })
}

function updateCount(column) {
    const count = column.querySelector(".right");
    count.innerText = column.querySelectorAll(".task").length;
}

addEventListenerOnColumn(todo);
addEventListenerOnColumn(progress);
addEventListenerOnColumn(done);


navBtn.addEventListener("click", (e) => {
    e.preventDefault();
    model.classList.add("active");
})

bg.addEventListener("click", (e) => {
    e.preventDefault();
    model.classList.remove("active");
})

const addTaskBtn = document.getElementById("addTaskInput");

addTaskBtn.addEventListener("click", (e) => {


    const title = document.getElementById("title");
    const desc = document.getElementById("desc");
    const date = document.getElementById("date");

    if (!title.value || !desc.value || !date.value) {
        alert("Enter Values Properly");
        return;
    }

    addTask(title.value, desc.value, date.value, todo)


    title.value = null;
    desc.value = null;
    date.value = null;



    //JSON FORMAT DATA


    columns.forEach((col) => {
        const tasks = col.querySelectorAll(".task")
        taskData[col.id] = Array.from(tasks).map((task) => {
            return {
                title: task.querySelector("h2").innerText,
                desc: task.querySelector(".desc").innerText,
                date: task.querySelector(".date").innerText,

            }
        })

        localStorage.setItem("tasks", JSON.stringify(taskData));
    })





})

function addTask(title, desc, date, column) {

    const div = document.createElement("div");
    div.classList.add("task");
    div.draggable = true;

    const h2 = document.createElement("h2");
    h2.textContent = title;

    const p1 = document.createElement("p");
    p1.classList.add("desc")
    p1.textContent = desc;

    const p2 = document.createElement("p");
    p2.classList.add("date")
    p2.textContent = date;

    const removeBtn = document.createElement("button");

    removeBtn.textContent = "DELETE";



    div.appendChild(h2);
    div.appendChild(p1);
    div.appendChild(p2);
    div.appendChild(removeBtn);

    column.appendChild(div);

    model.classList.remove("active");

    makeDraggable(div);
    updateCount(todo);

    removeBtn.addEventListener("click", (e) => {
        updateLocalStorage(title);
        div.remove();
        updateCount(todo);
        updateCount(progress);
        updateCount(done)
    })

}

function updateLocalStorage(title) {
    Object.keys(taskData).forEach((columnId) => {
        taskData[columnId] = taskData[columnId].filter(
            task => task.title !== title
        );
    });

    localStorage.setItem("tasks", JSON.stringify(taskData));
}



