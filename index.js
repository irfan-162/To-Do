const addBtn = document.getElementById("iBtn");
const par = document.getElementById("TaskList");
const ongoingTask = document.getElementById("ongoingTask");

addBtn.addEventListener("click", () => {
    const taskS = document.getElementById("task").value.trim();
    if (taskS === "") return; 

    const newT = document.createElement("p");
    newT.textContent = taskS;

    const doBtn = document.createElement("button");
    const delBtn = document.createElement("button");

    doBtn.innerText = "Do Now";
    delBtn.innerText = "Delete";

    doBtn.classList.add("doBtn");
    delBtn.classList.add("delBtn");

    const list = document.createElement("div");
    list.classList.add("list");

    list.appendChild(newT);
    list.appendChild(doBtn);
    list.appendChild(delBtn);

    par.appendChild(list);

    document.getElementById("task").value = "";

    delBtn.addEventListener("click", () => {
        par.removeChild(list); 
    });

    doBtn.addEventListener("click", () => {
        const doneBtn = document.createElement("button");
        doneBtn.innerText = "Done";
        doneBtn.classList.add("doBtn");
        const newT = document.createElement("p");
        newT.textContent = taskS;
        const list2 = document.createElement("div");
        list2.classList.add("list");
        list2.appendChild(newT);
        list2.appendChild(doneBtn);

        ongoingTask.appendChild(list2);
        par.removeChild(list);
        doneBtn.addEventListener("click", () => {
            ongoingTask.removeChild(list2); 
        });
    });
});
