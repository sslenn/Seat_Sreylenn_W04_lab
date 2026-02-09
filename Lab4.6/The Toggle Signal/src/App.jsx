import { useState } from 'react'
import './App.css'


// Child Component: Receives 'isDone' status and 'onToggle' callback
function StatusBadge({ isDone, onToggle }) {
  return (
    <button onClick = {onToggle} >
      {isDone ? "Done" : "Pending"}
    </button>
  );
};  

function App() {
  const [isDone, setIsDone] = useState(false);

  return (
    <div style = {{ padding: '20px' }}>
      <h1>Task Status</h1>
      <StatusBadge isDone = {isDone} onToggle= {() => 
      setIsDone(!isDone)} />

    </div>
  );
}

export default App;

// objective : Create a component (StatusBadge) that displays a button showing "Pending" or "Done" based on its state. Clicking the button should toggle the state between these two values.
