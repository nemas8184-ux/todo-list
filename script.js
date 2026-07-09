const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const searchTask = document.getElementById("searchTask");

const totalTask = document.getElementById("totalTask");
const pendingTask = document.getElementById("pendingTask");
const completedTask = document.getElementById("completedTask");

// Date
const today = new Date();
document.getElementById("date").innerHTML = today.toDateString();

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTask(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter(){

    totalTask.innerHTML = tasks.length;

    let completed = tasks.filter(task => task.completed).length;

    completedTask.innerHTML = completed;

    pendingTask.innerHTML = tasks.length - completed;

}

function displayTask(){

    taskList.innerHTML="";

    tasks.forEach((task,index)=>{

        let li=document.createElement("li");

        li.innerHTML=`

        <span class="task-text ${task.completed ? "completed":""}">
        ${task.name}
        </span>

        <div class="actions">

        <i class="fa-solid fa-check"></i>

        <i class="fa-solid fa-trash"></i>

        </div>

        `;

        // Complete
        li.querySelector(".fa-check").onclick=()=>{

            tasks[index].completed=!tasks[index].completed;

            saveTask();

            displayTask();

        }

        // Delete
        li.querySelector(".fa-trash").onclick=()=>{

            tasks.splice(index,1);

            saveTask();

            displayTask();

        }

        taskList.appendChild(li);

    });

    updateCounter();

}

function addTask(){

    if(taskInput.value.trim()==""){

        alert("Please enter a task");

        return;

    }

    tasks.push({

        name:taskInput.value,

        completed:false

    });

    taskInput.value="";

    saveTask();

    displayTask();

}

addBtn.onclick=addTask;

taskInput.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        addTask();

    }

});

// Search

searchTask.addEventListener("keyup",()=>{

let filter=searchTask.value.toLowerCase();

let li=document.querySelectorAll("#taskList li");

li.forEach(item=>{

let text=item.innerText.toLowerCase();

item.style.display=text.includes(filter)?"flex":"none";

});

});

displayTask();