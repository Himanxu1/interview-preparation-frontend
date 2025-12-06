import { useState } from "react";
import "./App.css";
import NestedCheckbox from "./components/nestedCheckbox/NestedCheckbox";

function App() {
  const [checked, setChecked] = useState({});
  return (
    <>
      <h2>Coding Practice</h2>
      <NestedCheckbox checked={checked} setChecked={setChecked} />
    </>
  );
}

export default App;
