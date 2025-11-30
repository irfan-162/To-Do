const addBtn = document.getElementById("iBtn");
const par = document.getElementById("TaskList");
const ongoingTask = document.getElementById("ongoingTask");

addBtn.addEventListener("click", () => {
    const taskS = document.getElementById("task").value.trim();
    if (taskS === "") return; // prevent empty tasks

    // Create task paragraph
    const newT = document.createElement("p");
    newT.textContent = taskS;

    // Create buttons for this task
    const doBtn = document.createElement("button");
    const delBtn = document.createElement("button");

    doBtn.innerText = "Do Now";
    delBtn.innerText = "Delete";

    doBtn.classList.add("doBtn");
    delBtn.classList.add("delBtn");

    // Create a container div for task + buttons
    const list = document.createElement("div");
    list.classList.add("list");

    list.appendChild(newT);
    list.appendChild(doBtn);
    list.appendChild(delBtn);

    par.appendChild(list);

    // Clear input
    document.getElementById("task").value = "";

    // Add click events for the buttons
    delBtn.addEventListener("click", () => {
        par.removeChild(list); // remove only this task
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
            ongoingTask.removeChild(list2); // remove only this task
        });
    });
});
