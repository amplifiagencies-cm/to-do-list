// Utility selector
const $ = (s) => document.querySelector(s);

// Elements
const addNewBtn = $("#addNewBtn");
const emptyAddBtn = $("#emptyAddBtn");
const fabAdd = $("#fabAdd");
const modal = $("#taskModal");
const closeModalBtn = $("#closeModal");
const form = $("#taskForm");
const fCategory = $("#taskCategory");
const fDate = $("#taskDate");
const fStart = $("#taskStart");
const fEnd = $("#taskEnd");
const fTitle = $("#taskTitle");
const fDesc = $("#taskDesc");
const taskList = $("#taskList");
const emptyState = $("#emptyState");
const tasksCount = $("#tasksCount");

// Local storage setup
const STORAGE_KEY = "ocean_todo_tasks_v1";
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

// Helper functions
const saveTasks = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
const today = new Date().toISOString().slice(0, 10);

// Open/close modal
const openModal = () => modal.classList.add("show");
const closeModal = () => modal.classList.remove("show");

// Render tasks
function renderTasks() {
  const todayTasks = tasks.filter((t) => t.date === today);
  tasksCount.textContent = todayTasks.length;
  taskList.innerHTML = "";

  if (!todayTasks.length) {
    emptyState.hidden = false;
    return;
  }
  emptyState.hidden = true;

  todayTasks.forEach((t) => {
    const li = document.createElement("li");
    li.className = "task-item" + (t.completed ? " completed" : "");
    li.innerHTML = `
      <label class="check">
        <input type="checkbox" ${t.completed ? "checked" : ""}>
        <span class="custom-checkbox"></span>
      </label>
      <div class="task-main">
        <div class="task-top">
          <div class="task-time">${t.start || ""}${t.end ? " – " + t.end : ""}</div>
          <div class="task-actions"><button class="icon-btn del-btn">🗑</button></div>
        </div>
        <div class="task-title">${t.title}</div>
        <div class="task-desc">${t.desc || ""}</div>
      </div>
    `;

    // Handlers
    li.querySelector("input").addEventListener("change", (e) => {
      t.completed = e.target.checked;
      saveTasks();
      renderTasks();
    });

    li.querySelector(".del-btn").addEventListener("click", () => {
      tasks = tasks.filter((x) => x.id !== t.id);
      saveTasks();
      renderTasks();
    });

    taskList.appendChild(li);
  });
}

// Add new task
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const task = {
    id: uid(),
    title: fTitle.value.trim(),
    desc: fDesc.value.trim(),
    category: fCategory.value,
    date: fDate.value || today,
    start: fStart.value,
    end: fEnd.value,
    completed: false,
  };
  if (!task.title) return alert("Enter a title");
  tasks.push(task);
  saveTasks();
  renderTasks();
  form.reset();
  closeModal();
});

// Bind buttons
[addNewBtn, emptyAddBtn, fabAdd].forEach((b) => b?.addEventListener("click", openModal));
closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

// Initial render
renderTasks();