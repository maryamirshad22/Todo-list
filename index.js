
var list = document.getElementById("list");
var pendingCount = document.getElementById("pending");
var doneCount = document.getElementById("done");

function addtodo() {
    var todo = document.getElementById("todo");

    list.innerHTML += `<li> <input type='text' value=' ${todo.value} ' disabled/>
   <button onclick='deleteTodo(event)'> Delete </button> 
   <button onclick='editTodo(event)'> Edit </button></li>`
    todo.value = "";
    // console.log(todo.value)
}



function addTodoEnter(event) {
    if (event.keycode === 13) {
        addtodo()

    }
}
function deleteTodo(event) {
    event.target.parentNode.remove()
}
function editTodo(event) {
    var input = event.target.parentNode.childNodes[1];
    input.setAttribute("class", "focus-input")
    input.disabled = false;
    input.focus()
    event.target.innerHTML = "Update";
    event.target.setAttribute("onclick", 'updateTodo(event)')
}
function updateTodo(event) {
    var input = event.target.parentNode.childNodes[1];
     input.setAttribute("class", "")
    input.disabled = true;
    event.target.innerHTML = "Edit"
}


function deleteAll() {
    list.innerHTML = '';
}






