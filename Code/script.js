// Simple ToDo with localStorage
const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('list');
const leftCount = document.getElementById('leftCount');
const clearCompleted = document.getElementById('clearCompleted');
const clearAll = document.getElementById('clearAll');

let todos = JSON.parse(localStorage.getItem('simple_todos') || '[]');

function save(){
  localStorage.setItem('simple_todos', JSON.stringify(todos));
  render();
}

function render(){
  list.innerHTML = '';
  if(todos.length === 0){
    list.innerHTML = '<div class="empty">No tasks yet — add one above.</div>';
    leftCount.textContent = '0 tasks';
    return;
  }
  todos.forEach((t, idx) => {
    const li = document.createElement('li');
    li.className = 'item' + (t.done ? ' completed' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!t.done;
    checkbox.addEventListener('change', () => {
      todos[idx].done = checkbox.checked;
      save();
    });

    const title = document.createElement('div');
    title.className = 'title';
    title.textContent = t.text;
    title.title = 'Double-click to edit';
    title.addEventListener('dblclick', () => editTask(idx));

    const actions = document.createElement('div');
    actions.className = 'actions';

    const del = document.createElement('button');
    del.className = 'btn del';
    del.textContent = 'Delete';
    del.addEventListener('click', () => {
      if(confirm('Delete this task?')){
        todos.splice(idx,1);
        save();
      }
    });

    actions.appendChild(del);
    li.appendChild(checkbox);
    li.appendChild(title);
    li.appendChild(actions);
    list.appendChild(li);
  });

  const remaining = todos.filter(t=>!t.done).length;
  leftCount.textContent = remaining + (remaining === 1 ? ' task' : ' tasks');
}

function addTask(){
  const text = input.value.trim();
  if(!text) return;
  todos.push({text, done:false, created: Date.now()});
  input.value = '';
  save();
}

function editTask(idx){
  const newText = prompt('Edit task', todos[idx].text);
  if(newText === null) return; // cancelled
  const val = newText.trim();
  if(val === ''){
    alert('Task cannot be empty');
    return;
  }
  todos[idx].text = val;
  save();
}

addBtn.addEventListener('click', addTask);
input.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') addTask(); });

clearCompleted.addEventListener('click', ()=>{
  if(!confirm('Remove all completed tasks?')) return;
  todos = todos.filter(t=>!t.done);
  save();
});

clearAll.addEventListener('click', ()=>{
  if(!confirm('Remove ALL tasks?')) return;
  todos = [];
  save();
});

// initial render
render();
