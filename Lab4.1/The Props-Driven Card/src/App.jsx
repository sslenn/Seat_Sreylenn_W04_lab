
import './App.css'
import TaskItem from './taskitem.jsx'

function App() {
  const taskData = {
     id: 101, 
     name: "Buy Milk", 
     priority: "High"
  };

  return < TaskItem info = {taskData} />;
}

export default App


// objective : Create a component (TaskItem) that receives an object via props and displays its properties (name and priority) inside styled elements.