document.addEventListener('DOMContentLoaded', () => {

  const storedTasks = JSON.parse(localStorage.getItem('tasks')) || [];

  const addButton = document.getElementById('add-task-btn');
  const taskInput = document.getElementById('task-input');
  const taskList = document.getElementById('task-list');

  console.log(storedTasks)
  loadTasks(storedTasks);


  

  // function to add task to the list
  function removeTask() {
    
  }

  function loadTasks(storedTasks) {
    taskList.innerHTML = '';

    storedTasks.forEach((taskText, index) => {
      const listItem = document.createElement('li');
      listItem.textContent = taskText;

      taskList.appendChild(listItem)

      const removeButton = document.createElement('button');
      removeButton.textContent = 'Remove';
      removeButton.classList.add('remove-btn');
      removeButton.dataset.index = index;

      removeButton.addEventListener('click', (event) => {
        listItem.remove()

        const index = event.target.dataset.index;

        storedTasks.splice(index, 1)

        localStorage.setItem('tasks', JSON.stringify(storedTasks));
        loadTasks(storedTasks)
      })

      // A remove button to li element
      listItem.appendChild(removeButton);
    });
}

  function addTask() {
    const taskText = taskInput.value.trim();

    if(!taskText) { // Check if taskText is empty
      alert('Enter a task')
    }else{  // Excute this block if taskText is not empty
      storedTasks.push(taskText);

      localStorage.setItem('tasks', JSON.stringify(storedTasks));

      loadTasks(storedTasks)

      taskInput.value = '';
    }
  }

  // Add event listener to the Add task button
  addButton.addEventListener('click', addTask);

  // Listen for Enter key
  taskInput.addEventListener('keypress', (event) => {
    if(event.key === 'Enter') {
      addTask();
    }
  })
})