
import Task from './task.js';

const API = "http://localhost:5000/tasks";

const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addTask");

async function loadTasks(){
const res = await fetch(API);
const tasks = await res.json();
taskList.innerHTML="";

tasks.forEach(({_id,name,description,status})=>{
const li=document.createElement("li");
li.innerHTML=`
<div>
<b>${name}</b><br>
${description} - ${status}
</div>
<button class="delete">Delete</button>
`;

li.querySelector(".delete").onclick=()=>deleteTask(_id);
taskList.appendChild(li);
});
}

addBtn.onclick=async ()=>{

const name=document.getElementById("taskName").value;
const description=document.getElementById("taskDesc").value;

const task=new Task(name,description);

await fetch(API,{
method:"POST",
headers:{'Content-Type':'application/json'},
body:JSON.stringify(task)
});

loadTasks();
};

async function deleteTask(id){
await fetch(API+"/"+id,{method:"DELETE"});
loadTasks();
}

loadTasks();
