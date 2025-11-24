
const API_BASE = "http://localhost:5001/api";

const loadBtn = document.getElementById("loadBtn");
const userIdInput = document.getElementById("userIdInput");

const userCard = document.getElementById("userCard");
const todoListEl = document.getElementById("todoList");
const achList = document.getElementById("achList");

const createForm = document.getElementById("createForm");
const titleInput = document.getElementById("title");
const descInput = document.getElementById("desc");
const priorityInput = document.getElementById("priority");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

let CURRENT_USER = null;
let TODOS = [];
let DAILY_QUEST = null;

function renderUserCard(user) {
  userCard.innerHTML = `
    <div class="user-card">
      <div class="user-top">
        <h2>${user.name}</h2>
        <span class="level-badge">Lvl ${user.level}</span>
      </div>
      <p class="muted">Streak: ${user.streak} day(s)</p>
      <p class="muted">Completed: ${user.completedTodos}</p>
    </div>
  `;
}

function renderProgress(user) {
  const percent = Math.round((user.currentXP / user.xpToNextLevel) * 100);
  progressFill.style.width = percent + "%";
  progressText.innerText = `${user.currentXP} / ${user.xpToNextLevel} XP`;
}

function renderTodos() {
  todoListEl.innerHTML = "";

  if (!TODOS.length) {
    todoListEl.innerHTML = `<li class="muted">No todos yet — create one!</li>`;
    return;
  }

  TODOS.forEach((t) => {
    const li = document.createElement("li");
    li.className = "todo-item";

    li.innerHTML = `
      <div class="todo-left">
        <div>
          <div class="todo-title">${t.title}</div>
          <div class="todo-desc">${t.description || ""}</div>
          <div class="todo-meta">
            <span>${t.priority}</span>
            ${t.isCompleted
        ? `<span class="muted">Completed ✓</span>`
        : ""
      }
          </div>
        </div>
      </div>

      <div>
        ${!t.isCompleted
        ? `<button class="btn btn-complete" data-c="${t.id}">Complete</button>`
        : ""
      }
        <button class="btn btn-delete" data-d="${t.id}">Delete</button>
      </div>
    `;

    todoListEl.appendChild(li);
  });
}

// function renderAchievements(user) {
//   achList.innerHTML = "";

//   user.achievements.forEach((a) => {
//     achList.innerHTML += `
//       <div class="ach-card">
//         <div class="ach-icon">🏆</div>
//         <div>
//           <strong>${a}</strong>
//           <div class="muted">Unlocked</div>
//         </div>
//       </div>
//     `;
//   });
// }

async function loadUserAchievements(userId) {
  try {
    const res = await fetch(`${API_BASE}/users/${userId}/achievements`);
    if (!res.ok) throw new Error("Failed to fetch achievements");

    const data = await res.json(); // { unlocked: [...], locked: [...] }

    if (!data || (!data.unlocked && !data.locked)) {
      renderAchievements({ unlocked: [], locked: [] });
      return;
    }

    renderAchievements(data);
  } catch (err) {
    console.error("Error loading achievements:", err);
    renderAchievements({ unlocked: [], locked: [] });
  }
}

function renderAchievements({ unlocked = [], locked = [] }) {
  achList.innerHTML = "";

  if (unlocked.length === 0 && locked.length === 0) {
    achList.innerHTML = `<div class="muted">No achievements yet</div>`;
    return;
  }

  unlocked.forEach(a => {
    achList.innerHTML += `
      <div class="ach-card">
        <div class="ach-icon">${a.icon}</div>
        <div>
          <strong>${a.name}</strong>
          <div class="muted">${a.description}</div>
        </div>
      </div>
    `;
  });

  locked.forEach(a => {
    achList.innerHTML += `
      <div class="ach-card ach-locked">
        <div class="ach-icon">${a.icon}</div>
        <div>
          <strong>${a.name}</strong>
          <div class="muted">${a.description}</div>
        </div>
      </div>
    `;
  });
}





async function loadUserTodos(userId) {
  const res = await fetch(`${API_BASE}/todos/${userId}`);
  const data = await res.json();
  TODOS = data.map((t) => ({
    id: t._id,
    title: t.title,
    description: t.description,
    priority: t.priority,
    isCompleted: t.isCompleted,
  }));
  renderTodos();
}


loadBtn.addEventListener("click", async () => {
  const username = userIdInput.value.trim() || "demo";

  let searchRes = await fetch(`${API_BASE}/users/search/${username}`)
    .then(r => r.json());

  let user = Array.isArray(searchRes) && searchRes.length > 0
    ? searchRes[0]
    : null;

  if (!user) {
    const created = await fetch(`${API_BASE}/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: username }),
    }).then(r => r.json());

    user = created;
  }

  CURRENT_USER = user;

  renderUserCard(user);
  renderProgress(user);
  renderAchievements(user);
  await loadUserAchievements(CURRENT_USER._id);
  await loadDailyQuest();

  await loadUserTodos(user._id);
});


async function loadDailyQuest() {
  if (!CURRENT_USER?._id) return;

  try {
    const res = await fetch(`${API_BASE}/users/${CURRENT_USER._id}/daily-quest`);
    const data = await res.json();
    DAILY_QUEST = data;
    renderDailyQuest();
  } catch (err) {
    console.error(err);
    DAILY_QUEST = null;
    renderDailyQuest();
  }
}


function renderDailyQuest() {
  const el = document.getElementById("dailyQuest");
  if (!DAILY_QUEST) {
    el.innerHTML = "No quest today!";
    return;
  }

  el.innerHTML = `
    <div>
      <strong>Today's Quest:</strong> ${DAILY_QUEST.task} 
      (${DAILY_QUEST.completed}/${DAILY_QUEST.target})
    </div>
    <button id="completeQuestBtn" ${DAILY_QUEST.completed >= DAILY_QUEST.target ? "disabled" : ""}>
      Complete
    </button>
  `;

  document.getElementById("completeQuestBtn")?.addEventListener("click", async () => {
    alert("Complete quest backend call goes here");
  });
}



createForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!CURRENT_USER) return alert("Load a user first!");

  const res = await fetch(`${API_BASE}/todos/${CURRENT_USER._id}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: titleInput.value,
      description: descInput.value,
      priority: priorityInput.value,
    }),
  });

  await res.json();
  await loadUserTodos(CURRENT_USER._id);

  titleInput.value = "";
  descInput.value = "";
});


todoListEl.addEventListener("click", async (e) => {
  const completeId = e.target.dataset.c;
  const deleteId = e.target.dataset.d;

  if (completeId) {
    const res = await fetch(
      `${API_BASE}/todos/${CURRENT_USER._id}/${completeId}/complete`,
      { method: "POST" }
    );
    const { user } = await res.json();

    CURRENT_USER = user;
    renderUserCard(user);
    renderProgress(user);
    renderAchievements(user);
    await loadUserAchievements(CURRENT_USER._id);

    await loadUserTodos(CURRENT_USER._id);
  }

  if (deleteId) {
    await fetch(
      `${API_BASE}/todos/${CURRENT_USER._id}/${deleteId}`,
      { method: "DELETE" }
    );
    await loadUserTodos(CURRENT_USER._id);
  }
});
