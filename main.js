const inputFeild = document.querySelector('input[type="text"]');
const submitButton = document.querySelector('input[type="submit"]');
const container = document.querySelector(".container");
//if there is data in local storage
if (localStorage.length) {
  for (let i = 0; i < localStorage.length; i++) {
    const value = localStorage[localStorage.key(i)];
    const taskId = localStorage.key(i);
    createTask(value, taskId);
  }
}
// when user click on submit button
submitButton.addEventListener("click", function (e) {
  e.preventDefault();
  if (inputFeild.value) {
    const taskId = `task-id-${Date.now()}`;
    localStorage[taskId] = inputFeild.value;
    createTask(inputFeild.value, taskId);
  }
});
// create task function
function createTask(value, taskId) {
  const task = document.createElement("div");
  const p = document.createElement("p");
  const deleteButton = document.createElement("button");
  task.className = "task";
  task.id = taskId;
  p.textContent = value;
  deleteButton.textContent = "Delete";
  task.append(p, deleteButton);
  container.appendChild(task);
  inputFeild.value = "";
  btnDelete(deleteButton, taskId);
}
function btnDelete(deleteButton, taskId) {
  deleteButton.addEventListener("click", function () {
    localStorage.removeItem(taskId);
    deleteButton.parentElement.remove();
  });
}
