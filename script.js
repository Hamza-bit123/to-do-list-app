let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const add_btn = document.getElementById("add_btn");
const task_input = document.getElementById("add_input");
const task_container = document.getElementById("task_container");
const all = document.getElementById("all");
const active = document.getElementById("active");
const completed = document.getElementById("completed");
const them = document.getElementById("them");
const content_section = document.querySelector(".content_section");

them.addEventListener("click", function () {
  if (them.classList.contains("day")) {
    them.classList.remove("day");
    them.classList.add("dark");
    them.classList.add("bi-moon-fill");
  } else {
    them.classList.add("day");
    them.classList.remove("dark");
    them.classList.add("bi-sun-fill");
  }
  content_section.classList.toggle("light");
});
render("all");
dashboard();
// filter
function filter(filter) {
  if (filter == "active") {
    all.classList.remove("current");
    active.classList.add("current");
    completed.classList.remove("current");
  } else if (filter === "completed") {
    all.classList.remove("current");
    active.classList.remove("current");
    completed.classList.add("current");
  } else {
    all.classList.add("current");
    active.classList.remove("current");
    completed.classList.remove("current");
  }
  render(filter);
}

// add tasks
function add_task() {
  const name = task_input.value;
  if (!name && name.trim() === "") return;

  const task = {
    id: Date.now(),
    name: name.trim(),
    isCompleted: false,
  };

  tasks.push(task);
  save_task();
  task_input.value = "";
  render("all");
  dashboard();
}

// save tasks
function save_task() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// render
function render(filter) {
  let filtered = tasks;
  if (filter === "active") {
    filtered = tasks.filter((task) => !task.isCompleted);
  } else if (filter === "completed") {
    filtered = tasks.filter((task) => task.isCompleted);
  }

  task_container.innerHTML = "";

  filtered.forEach((task) => {
    const li = document.createElement("li");

    li.className = "task";
    li.innerHTML = `<div>
                      <input type="checkbox" id="checkbox" ${task.isCompleted ? "checked" : ""}>
                      <p class="task_name">${task.name}</p>
                    </div>
                    <i class="bi bi-pencil-square" id="edit_btn"></i>
                    <i class="bi bi-trash" id="delete_btn"></i>
                  `;

    const complete_btn = li.querySelector("#checkbox");
    complete_btn.addEventListener("change", () => {
      togleCompletion(task.id);
    });

    const edit_btn = li.querySelector("#edit_btn");
    edit_btn.addEventListener("click", () => {
      edit_task(task.id);
    });

    const delete_btn = li.querySelector("#delete_btn");
    delete_btn.addEventListener("click", () => {
      delete_task(task.id);
    });

    task_container.appendChild(li);
  });
}
//dashboard
function dashboard() {
  const count_total = document.getElementById("count_total");
  const count_completed = document.getElementById("count_completed");
  const count_pending = document.getElementById("count_pending");

  const completed = tasks.filter((t) => t.isCompleted).length;
  const pending = tasks.filter((t) => !t.isCompleted).length;
  const total = completed + pending;

  count_total.innerText = total;
  count_completed.innerText = completed;
  count_pending.innerText = pending;

  const description = document.getElementById("description");
  const percent = document.querySelector(".percent");
  const progress_completed = document.getElementById("progress_completed");

  description.innerText = `${completed} of ${total} tasks completed`;
  const percent_ = completed
    ? `${((completed * 100) / total).toFixed(1)}%`
    : `${0}%`;
  percent.innerText = percent_;
  progress_completed.style.width = percent_;
}
// control the complete checkbox
function togleCompletion(id) {
  tasks = tasks.map((t) =>
    t.id === id ? { ...t, isCompleted: !t.isCompleted } : t,
  );
  save_task();
  filter();
  render();
  dashboard();
}

// edit tasks
function edit_task(id) {
  const edit_dialog = document.getElementById("edit_dialog");
  const edit_input = document.getElementById("edit_input");
  const cancel_btn = document.getElementById("cancel_btn");
  const edit_form = document.getElementById("edit_form");

  const task = tasks.filter((t) => t.id === id);
  edit_input.value = task[0].name;
  edit_dialog.showModal();

  cancel_btn.addEventListener("click", function () {
    edit_dialog.close();
  });

  edit_input.focus();
  edit_form.addEventListener("submit", function () {
    const name = edit_input.value;
    if (!name && name.trim() === "") return;

    tasks = tasks.map((t) => (t.id === id ? { ...t, name: name.trim() } : t));
    save_task();
    render();
    dashboard();
  });
}

// delete tasks
function delete_task(id) {
  tasks = tasks.filter((t) => t.id !== id);
  save_task();
  render();
  dashboard();
}

add_btn.addEventListener("click", add_task);
all.addEventListener("click", () => {
  filter("all");
});
active.addEventListener("click", () => {
  filter("active");
});
completed.addEventListener("click", () => {
  filter("completed");
});
