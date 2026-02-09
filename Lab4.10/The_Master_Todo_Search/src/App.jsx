import { useState } from 'react'
import './App.css'

function App() {
const [search, setSearch] = useState('');
const items = ["Apple", "Banana", "Cherry"];

  return (
    <>
      <input
        type="text"
        placeholder="Search..."
        value = {search}
        onChange = {(e) => setSearch(e.target.value)}
      />

      <ul>
        {items.filter(item => item.toLowerCase().includes(search.toLowerCase())).map((item, index) => (
          <li key = {index} > {item} </li>
        ))}
      </ul>
    </>
  )
}

export default App
