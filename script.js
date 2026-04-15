const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
const tasks = document.querySelectorAll(".task");
const toggle_modal = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal");
const add_task_btn = document.querySelector(".add-task-btn");
const task_Title = document.querySelector(".task_Title");
const task_desc = document.querySelector(".task_desc");
const task_column = document.querySelector(".task-column");
const bg = document.querySelector(".bg");
const deleteTask = document.querySelector(".deleteTask");
let dragElement = null;
const columns = [todo, progress, done];
let tasksData = {};

if (localStorage.getItem("tasks")) {
  const data = JSON.parse(localStorage.getItem("tasks"));
  for (const col in data) {
    const column = document.querySelector(`#${col}`);
    data[col].forEach((task) => {
      const div = document.createElement("div");

      div.classList.add("task");
      div.setAttribute("draggable", "true");

      div.innerHTML = `
      <h2>${task.title}</h2>
      <p>${task.desc}</p>
      <button class="deleteTask">Delete</button>
      `;
      column.appendChild(div);
      div.addEventListener("drag", (e) => {
        dragElement = div;
      });
    });
    const tasks = column.querySelectorAll(".task");
    const count = column.querySelector(".right");
    count.innerText = tasks.length;
  }
}

tasks.forEach((task) => {
  task.addEventListener("drag", (e) => {
    dragElement = task;
  });
});

columns.forEach((col) => {
  const tasks = col.querySelectorAll(".task");
  const count = col.querySelector(".right");
  count.innerText = tasks.length;
});

function addDragcolumn(column) {
  column.addEventListener("dragenter", (e) => {
    e.preventDefault();
    column.classList.add("hover-over");
  });
  column.addEventListener("dragleave", (e) => {
    e.preventDefault();
    column.classList.remove("hover-over");
  });

  column.addEventListener("dragover", (e) => {
    e.preventDefault();
  });
  column.addEventListener("drop", (e) => {
    e.preventDefault();

    column.appendChild(dragElement);
    column.classList.remove("hover-over");

    columns.forEach((col) => {
      const tasks = col.querySelectorAll(".task");
      const count = col.querySelector(".right");
      tasksData[col.id] = Array.from(tasks).map((t) => {
        return {
          title: t.querySelector("h2").textContent,
          desc: t.querySelector("p").textContent,
        };
      });
      localStorage.setItem("tasks", JSON.stringify(tasksData));
      count.innerText = tasks.length;
    });
  });
}
addDragcolumn(todo);
addDragcolumn(progress);
addDragcolumn(done);

toggle_modal.addEventListener("click", () => {
  modal.classList.toggle("active");
});
bg.addEventListener("click", () => {
  modal.classList.remove("active");
});

add_task_btn.addEventListener("click", (e) => {
  if (task_Title.value.trim() === "" || task_desc.value.trim() === "") {
    alert("Please fill all fields");
    return;
  }
  modal.classList.remove("active");
  let div = document.createElement("div");
  div.draggable = "true";
  div.classList.add("task");
  let h2 = document.createElement("h2");
  let p = document.createElement("p");
  let button = document.createElement("button");
  button.classList.add("deleteTask");
  h2.textContent = task_Title.value;
  p.textContent = task_desc.value;
  button.textContent = "Delete";
  div.appendChild(h2);
  div.appendChild(p);
  div.appendChild(button);
  task_column.appendChild(div);

  columns.forEach((col) => {
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".right");
    tasksData[col.id] = Array.from(tasks).map((t) => {
      return {
        title: t.querySelector("h2").textContent,
        desc: t.querySelector("p").textContent,
      };
    });
    localStorage.setItem("tasks", JSON.stringify(tasksData));
    count.innerText = tasks.length;
  });
  task_Title.value = "";
  task_desc.value = "";
  div.addEventListener("drag", () => {
    dragElement = div;
  });
});

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("deleteTask")) {
    e.target.parentElement.remove();
    columns.forEach((col) => {
      const tasks = col.querySelectorAll(".task");
      const count = col.querySelector(".right");
      tasksData[col.id] = Array.from(tasks).map((t) => {
        return {
          title: t.querySelector("h2").textContent,
          desc: t.querySelector("p").textContent,
        };
      });
      localStorage.setItem("tasks", JSON.stringify(tasksData));
      count.innerText = tasks.length;
    });
  }
});
