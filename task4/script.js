// ================================
// TASKFLOW PRO
// ================================

let tasks =
JSON.parse(
localStorage.getItem("taskflow_tasks")
) || [];

// ================================
// SECTION NAVIGATION
// ================================

function showSection(sectionId, element){

document
.querySelectorAll(".section")
.forEach(section=>{

section.classList.remove(
"active-section"
);

});

document
.getElementById(sectionId)
.classList.add(
"active-section"
);

document
.querySelectorAll(".sidebar li")
.forEach(item=>{

item.classList.remove("active");

});

element.classList.add("active");

}

// ================================
// LIVE CLOCK
// ================================

function updateClock(){

const now = new Date();

const time =
now.toLocaleTimeString();

const clock =
document.getElementById("clock");

if(clock){

clock.innerText = time;

}

}

setInterval(updateClock,1000);

updateClock();

// ================================
// ADD TASK
// ================================

function addTask(){

const taskInput =
document.getElementById(
"taskInput"
);

const taskDate =
document.getElementById(
"taskDate"
);

const priority =
document.getElementById(
"priority"
);

const title =
taskInput.value.trim();

if(title === ""){

alert(
"Please enter a task"
);

return;

}

const task = {

id: Date.now(),

title:title,

date:taskDate.value,

priority:
priority.value,

completed:false

};

tasks.push(task);

saveTasks();

renderTasks();

taskInput.value = "";

taskDate.value = "";

}

// ================================
// SAVE TASKS
// ================================

function saveTasks(){

localStorage.setItem(

"taskflow_tasks",

JSON.stringify(tasks)

);

updateDashboard();

}

// ================================
// DELETE TASK
// ================================

function deleteTask(id){

tasks = tasks.filter(

task => task.id !== id

);

saveTasks();

renderTasks();

}

// ================================
// COMPLETE TASK
// ================================

function toggleTask(id){

tasks = tasks.map(task=>{

if(task.id === id){

task.completed =
!task.completed;

}

return task;

});

saveTasks();

renderTasks();

}

// ================================
// EDIT TASK
// ================================

function editTask(id){

const task =
tasks.find(
t => t.id === id
);

const updated =
prompt(

"Edit Task",

task.title

);

if(updated){

task.title =
updated;

saveTasks();

renderTasks();

}

}

// ================================
// FILTER + SEARCH
// ================================

function renderTasks(){

const taskList =
document.getElementById(
"taskList"
);

if(!taskList) return;

taskList.innerHTML = "";

const search =
document.getElementById(
"searchInput"
).value.toLowerCase();

const filter =
document.getElementById(
"filterSelect"
).value;

tasks.forEach(task=>{

if(

search &&
!task.title
.toLowerCase()
.includes(search)

){

return;

}

if(

filter==="completed"
&&
!task.completed

){

return;

}

if(

filter==="pending"
&&
task.completed

){

return;

}

const card =
document.createElement(
"div"
);

card.className =
`task-card glass
${task.completed ?
"completed" : ""}`;

let priorityClass =

task.priority
.toLowerCase();

card.innerHTML =

`
<div class="task-left">

<div class="task-title">

${task.title}

</div>

<div class="task-date">

📅 ${task.date || "No Date"}

</div>

</div>

<div class="task-right">

<span class="priority ${priorityClass}">

${task.priority}

</span>

<button
class="complete-btn"
onclick="toggleTask(${task.id})">

${task.completed ?
"Undo" :
"Complete"}

</button>

<button
class="edit-btn"
onclick="editTask(${task.id})">

Edit

</button>

<button
class="delete-btn"
onclick="deleteTask(${task.id})">

Delete

</button>

</div>
`;

taskList.appendChild(card);

});

updateDashboard();

}

// ================================
// DASHBOARD STATS
// ================================

function updateDashboard(){

const total =
tasks.length;

const completed =
tasks.filter(

task=>task.completed

).length;

const pending =
total - completed;

const rate =

total === 0

?

0

:

Math.round(
(completed / total)
* 100
);

setValue(
"totalTasks",
total
);

setValue(
"completedTasks",
completed
);

setValue(
"pendingTasks",
pending
);

setValue(
"completionRate",
rate + "%"
);

// analytics

setValue(
"analyticsTotal",
total
);

setValue(
"analyticsCompleted",
completed
);

setValue(
"analyticsPending",
pending
);

setValue(
"analyticsRate",
rate + "%"
);

// progress

const progress =
document.getElementById(
"progressFill"
);

if(progress){

progress.style.width =
rate + "%";

}

// recent tasks

const recent =
document.getElementById(
"recentTasks"
);

if(recent){

recent.innerHTML = "";

tasks
.slice(-5)
.reverse()
.forEach(task=>{

const li =
document.createElement(
"li"
);

li.innerText =
task.title;

recent.appendChild(li);

});

}

}

// ================================
// SET VALUE
// ================================

function setValue(id,value){

const el =
document.getElementById(id);

if(el){

el.innerText =
value;

}

}

// ================================
// SEARCH
// ================================

document
.addEventListener(
"DOMContentLoaded",
()=>{

const search =
document.getElementById(
"searchInput"
);

const filter =
document.getElementById(
"filterSelect"
);

if(search){

search.addEventListener(
"input",
renderTasks
);

}

if(filter){

filter.addEventListener(
"change",
renderTasks
);

}

renderTasks();

}
);

// ================================
// CLEAR TASKS
// ================================

function clearTasks(){

const confirmDelete =

confirm(
"Delete all tasks?"
);

if(confirmDelete){

tasks = [];

saveTasks();

renderTasks();

}

}

// ================================
// THEME TOGGLE
// ================================

function toggleTheme(){

document.body
.classList.toggle(
"light-theme"
);

}

// ================================
// ENTER KEY
// ================================

document
.addEventListener(
"keypress",
(e)=>{

if(
e.key === "Enter"
){

const input =
document.getElementById(
"taskInput"
);

if(
document.activeElement
===
input
){

addTask();

}

}

}
);

// ================================
// INITIAL LOAD
// ================================

renderTasks();
updateDashboard();