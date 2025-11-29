document.addEventListener('DOMContentLoaded', () => {
  const addButton = document.getElementById('add-task-btn');
  const taskInput = document.getElementById('task-input');
  const taskList = document.getElementById('task-list');

  // function to add task to the list
  function addTask() {
    const taskText = taskInput.value.trim();

    if(!taskText) { // Check if taskText is empty
      alert('Enter a task')
    }else{  // Excute this block if taskText is not empty
      const listItem = document.createElement('li');
      listItem.textContent = taskText;

      const removeButton = document.createElement('button');
      removeButton.textContent = 'Remove';
      removeButton.classList.add('remove-btn');

      removeButton.addEventListener('click', () => {
        listItem.remove()
      })

      // Append remove button to li element
      listItem.appendChild(removeButton);

      // Append li element to taskList
      taskList.appendChild(listItem);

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