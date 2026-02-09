import "./App.css";

function TaskList({ tasks }) {
  return (
    <ul>
        {tasks.map((task, index) => (
          <li key = {index} > {task}</li>
        ))}
    </ul>
  );
}

function EmptyMessage() {
  return <p> No Tasks available.Please add a new task.</p>;
}

function App() {
  const tasks = [];

  return (
    <>
      {tasks.length > 0 ? < TaskList tasks = {tasks} /> : < EmptyMessage />}
    </>
  );
}

export default App;
