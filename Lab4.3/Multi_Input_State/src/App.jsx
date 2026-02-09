
import './App.css'
import React, { useState } from 'react';

function App() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  return (
    <form>
      <input 
        placeholder="Title" 
        value = {title} 
        onChange={(e) => setTitle(e.target.value)} 
      /> <br />
      
      <input 
        placeholder="Description" 
        value = {desc} 
        onChange={(e) => setDesc(e.target.value)} 
      />
      
      <p>Preview :<br /> {title} - {desc} </p>
      
    </form>
  );
}

export default App

// objective : Create a form with two input fields (Title and Description) that update and display their values in real-time using React state management.

