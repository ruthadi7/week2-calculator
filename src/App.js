import { useState } from "react";
import "./App.css";

function App() {
    const [input, setInput] = useState("");
  
  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
  };

  const handleEqual = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };
  
  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+",
     ];

  return (
           
      <div className="calculator">
        <h1 className="title">Calculator</h1>
                           <div className="display">{input || "0"}</div>

      <div className="buttons">
        {buttons.map((btn, index) => {
          if (btn === "=")
            return (
              <button key={index} className="equal" onClick={handleEqual}>
                =
              </button>
            );

          return (
            <button
              key={index}
              onClick={() => handleClick(btn)}
            >
              {btn}
            </button>
          );
        })}

        <button className="clear" onClick={handleClear}>C</button>
      </div>
    </div>
      );
}

export default App;