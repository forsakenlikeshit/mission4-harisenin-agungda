const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("priority");
const todoList = document.getElementById("todoList");
const doneList = document.getElementById("doneList");
const addTaskBtn = document.getElementById("addTask");
const deleteAllBtn = document.getElementById("deleteAll");
const currentDate = document.getElementById("currentDate");
const editProfileBtn = document.getElementById("editProfile");
const userName = document.getElementById("userName");
const userRole = document.getElementById("userRole");
const dueDateInput = document.getElementById("dueDate");
const navButtons = document.querySelectorAll(".bottom-nav button");



editProfileBtn.addEventListener("click", () => {
  const newName = prompt("Masukkan nama:", userName.textContent);
  const newRole = prompt("Masukkan jabatan:", userRole.textContent);

  if (newName) userName.textContent = newName;
  if (newRole) userRole.textContent = newRole;
});

const today = new Date();
currentDate.textContent = today.toDateString();

addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  const dueDate = dueDateInput.value;

  if (!taskText) return alert("Tugas tidak boleh kosong");

  const li = document.createElement("li");
  li.classList.add(`priority-${prioritySelect.value}`);

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const span = document.createElement("span");

  // ===== DUE DATE LOGIC =====
  let dueText = "";
  if (dueDate) {
    const taskDate = new Date(dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (taskDate < today) {
      li.classList.add("overdue");
      dueText = ` ⏰ ${dueDate} (Late)`;
    } else {
      dueText = ` ⏰ ${dueDate}`;
    }
  }

  span.textContent = `${taskText} (${prioritySelect.value})${dueText}`;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";

  checkbox.addEventListener("change", () => {
    li.classList.add("done");
    checkbox.disabled = true;
    doneList.appendChild(li);
  });

  deleteBtn.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  todoList.appendChild(li);

  
  taskInput.value = "";
  dueDateInput.value = "";
});

deleteAllBtn.addEventListener("click", () => {
  todoList.innerHTML = "";
});

function showTab(tab) {
  homeTab.classList.add("hidden");
  todoTab.classList.add("hidden");
  doneTab.classList.add("hidden");

  if (tab === "home") {
    homeTab.classList.remove("hidden");

    document.getElementById("homeTodoWrap").appendChild(todoList);
    document.getElementById("homeDoneWrap").appendChild(doneList);
    document.getElementById("homeDeleteWrap").appendChild(deleteAllBtn);
  }

  if (tab === "todo") {
    todoTab.classList.remove("hidden");

    document.getElementById("todoWrap").appendChild(todoList);
    document.getElementById("todoDeleteWrap").appendChild(deleteAllBtn);
  }

  if (tab === "done") {
    doneTab.classList.remove("hidden");

    document.getElementById("doneWrap").appendChild(doneList);
  }
}

showTab("home");

const tabButtons = document.querySelectorAll(".bottom-nav button");

    tabButtons.forEach(btn => {
     btn.addEventListener("click", () => {
     const tab = btn.dataset.tab;

     showTab(tab);
         
     tabButtons.forEach(b => b.classList.remove("active"));
     btn.classList.add("active");
    });
});


