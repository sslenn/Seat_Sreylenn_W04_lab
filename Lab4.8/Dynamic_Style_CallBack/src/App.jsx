import { useState } from "react";

const ColorPicker = ({ onColorChange }) => (
  <input type = "color" onChange={(e) => onColorChange(e.target.value)} />
);

function App() {
  const [bg, setBg] = useState("#ffffff");

  return (
    <div
      style={{
        backgroundColor: bg,
        minHeight: "100vh",
        minWidth: "100vw",
        padding: "20px"
      }}
    >
      <h3>Pick a background color:</h3>
      <ColorPicker onColorChange = {setBg} />
    </div>
  );
}

export default App;
