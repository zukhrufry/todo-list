document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("todo-form");
    const todoInput = document.getElementById("todo-input");
    const dateInput = document.getElementById("date-input");
    const todoList = document.getElementById("todo-list");
    const filterInput = document.getElementById("filter-input");
  
    // Tambah To-Do
    form.addEventListener("submit", (e) => {
      e.preventDefault();
  
      const todoText = todoInput.value.trim();
      const todoDate = dateInput.value;
  
      if (todoText === "" || todoDate === "") {
        alert("Harap isi semua field!");
        return;
      }
  
      const li = document.createElement("li");
      li.innerHTML = `
        <span>${todoText} - <small>${todoDate}</small></span>
        <button class="delete-btn">Hapus</button>
      `;
  
      todoList.appendChild(li);
  
      // Reset input
      todoInput.value = "";
      dateInput.value = "";
    });
  
    // Hapus To-Do
    todoList.addEventListener("click", (e) => {
      if (e.target.classList.contains("delete-btn")) {
        e.target.parentElement.remove();
      }
    });
  
    // Filter To-Do
    filterInput.addEventListener("keyup", () => {
      const filterValue = filterInput.value.toLowerCase();
      const todos = todoList.getElementsByTagName("li");
  
      Array.from(todos).forEach((todo) => {
        const text = todo.textContent.toLowerCase();
        if (text.includes(filterValue)) {
          todo.style.display = "";
        } else {
          todo.style.display = "none";
        }
      });
    });
  });
  