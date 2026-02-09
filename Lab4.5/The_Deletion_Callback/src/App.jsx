import { useState } from 'react'
import './App.css'

// Child Component: Receives the task name and a callback function
const TaskItem = ({ name, onRemove }) => (
  <li>
    {name} <button onClick = {onRemove}>Delete</button>
  </li>
);


function App() {
  const [tasks, setTasks] = useState(["React", "JSX", "Props"]);

  const removeTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index); 
    setTasks(updatedTasks);
  };

  return (
    <div>
      <h3>Task List</h3>
      <ul>
        {tasks.map((t, i) => (
          <TaskItem 
            key = {i} 
            name = {t} 
            onRemove = {() => removeTask(i)} 
          />
        ))}
      </ul>
    </div>
  );
}


export default App

// objective : Create a component that maintains a list of tasks in its state. Each task should have a "Delete" button that removes the task from the list when clicked, using a callback function passed to the child component.