const todolist = document.querySelector(".todolist");
const inputbox = document.querySelector(".inputbox");
const addbutton = document.querySelector(".addbutton");
let editTodo = null;
const addTodo = () => {
  if (inputbox.value !== "") {
    if (addbutton.value == "edit") {
      addbutton.value = "Add";
      let oldvalue = editTodo.innerHTML;
      editlocaltodo(oldvalue);
      editTodo.innerHTML = inputbox.value;
      inputbox.value = "";
    } else {
      savelocally(inputbox.value);
      const li = document.createElement("li");
      const p = document.createElement("p");
      p.innerText = inputbox.value;
      li.append(p);
      todolist.append(li);
      inputbox.value = "";
      const editbtn = document.createElement("button");
      editbtn.classList.add("button", "green");
      editbtn.innerText = "edit";
      const deletebtn = document.createElement("button");
      deletebtn.classList.add("button", "red");
      deletebtn.innerText = "Remove";
      li.append(editbtn, deletebtn);
    }
  } else {
    alert("enter first todo item");
  }
};
const updateTodo = (e) => {
  if (e.target.innerHTML == "Remove") {
    const parent = e.target.parentElement;
    parent.remove();
    deleteLocaltodo(parent);
  }
  if (e.target.innerHTML == "edit") {
    inputbox.value = e.target.previousElementSibling.innerHTML;
    inputbox.focus();
    addbutton.value = "edit";
    editTodo = e.target.previousElementSibling;
  }
};
const savelocally = (todo) => {
  let todos;
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }
  todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(todos));
};

const getlocalTodos = () => {
  let todos;
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
    todos.forEach((Todoitem) => {
      console.log(Todoitem)
      const li = document.createElement("li");
      const p = document.createElement("p");
      p.innerText = Todoitem;
      inputbox.value = "";
      li.append(p);
      todolist.append(li);
      const editbtn = document.createElement("button");
      editbtn.classList.add("button", "green");
      editbtn.innerText = "edit";
      const deletebtn = document.createElement("button");
      deletebtn.classList.add("button", "red");
      deletebtn.innerText = "Remove";
      li.append(editbtn, deletebtn);
    });
  }
};

const deleteLocaltodo = (parent) => {
  let todos;
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }
  const todotext = parent.children[0].innerHTML;
  const todoindex = todos.indexOf(todotext);
   todos =todos.splice(todoindex, 1);
  localStorage.setItem("todos", JSON.stringify(todos));
};

const editlocaltodo = (oldTodo) => {
  let todos = JSON.parse(localStorage.getItem("todos")) || [];
  let todoindex = todos.indexOf(oldTodo);
  if (todoindex !== -1) {
    todos[todoindex] = inputbox.value;
    localStorage.setItem("todos", JSON.stringify(todos));
  }
};

window.addEventListener("DOMContentLoaded", getlocalTodos);
addbutton.addEventListener("click", addTodo);
todolist.addEventListener("click", updateTodo);
