import React, { useState } from "react";
import "./App.css";

function App() {
  const [list, setList] = useState(["Task 1"]);
  const [inputValue, setInputValue] = useState(" "); 

  const handleAdd = () => {
    if (inputValue.trim() !== "") {
      setList([...list, inputValue]);
      setInputValue("");
    }
  };  

  return (
    <div>
      <input
        type="text"
        value = {inputValue}
        onChange = {(e) => setInputValue(e.target.value)}
      />
      <button style = {{ marginLeft: "10px" }} onClick = {handleAdd} >Add Item</button>

      <ul>
        {list.map((task) => (
          <li> {task} </li>
        ))}
      </ul> 
    </div>
  );
}

export default App;

// objective : Create a component that maintains a list of tasks in its state. Include a text input and a button to add new tasks to the list, and display the updated list dynamically.
