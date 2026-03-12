const taskNameEl = document.getElementById('taskName');
const priorityEl = document.getElementById('priority');
const addBtn = document.getElementById('addBtn');
const taskListEl = document.getElementById('taskList');
const filterBtns = document.querySelectorAll('button.filter');
let currentFilter = 'all';

addBtn.addEventListener('click', () => {
  const name = taskNameEl.value.trim();
  const priority = priorityEl.value;
  if (!name) return;

  const li = document.createElement('li');
  li.dataset.status = 'pending';
  li.dataset.priority = priority;
  li.innerHTML = `
    <span class="text">${name} (${priority})</span>
    <span class="actions">
      <button class="toggle">Complete</button>
      <button class="delete">Delete</button>
    </span>
  `;

  taskListEl.appendChild(li);
  taskNameEl.value = '';
  priorityEl.value = 'Medium';
  applyFilter();
});

taskListEl.addEventListener('click', (e) => {
  const target = e.target;
  if (target.classList.contains('delete')) {
    target.closest('li').remove();
    return;
  }

  if (target.classList.contains('toggle')) {
    const li = target.closest('li');
    if (li.dataset.status === 'pending') {
      li.dataset.status = 'completed';
      li.classList.add('completed');
      target.textContent = 'Undo';
    } else {
      li.dataset.status = 'pending';
      li.classList.remove('completed');
      target.textContent = 'Complete';
    }
    applyFilter();
  }
});

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    applyFilter();
  });
});

function applyFilter() {
  taskListEl.querySelectorAll('li').forEach((li) => {
    const status = li.dataset.status;
    if (currentFilter === 'all') {
      li.style.display = '';
    } else if (currentFilter === 'completed') {
      li.style.display = status === 'completed' ? '' : 'none';
    } else if (currentFilter === 'pending') {
      li.style.display = status === 'pending' ? '' : 'none';
    }
  });
}
