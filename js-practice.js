let count=0;
let tasks = [];
let counter=document.querySelector("#count-display");
let increment=document.querySelector("#add");
let decrement=document.querySelector("#remove");
let res=document.querySelector("#reset");
let todoinput=document.querySelector("#todo-input");
let addbtn=document.querySelector("#add-btn");
let todolist=document.querySelector("#todo-list");
function changeCount(newcount){
    count=newcount;
    counter.textContent=count;

}
function renderTasks(){
    todolist.innerHTML="";
    for(let i=0;i<tasks.length;i++){
        let li=document.createElement("li");
        li.textContent=tasks[i];
        let delbtn=document.createElement("button");
        delbtn.textContent="Delete";
        delbtn.addEventListener("click", function(){
        tasks.splice(i,1);
    renderTasks();
    
})
        li.appendChild(delbtn);
        todolist.appendChild(li);
        
    }

}


increment.addEventListener("click", function(){
    changeCount(count+1);

});
decrement.addEventListener("click", function()
{
    changeCount(count-1);
});
res.addEventListener("click", function(){
    changeCount(0);
});
addbtn.addEventListener("click", function(){
    let text=todoinput.value;
    let cleantext=text.trim();
    if(cleantext =="") return;
    
    tasks.push(cleantext);
    renderTasks();
    
});
renderTasks();