import React from "react";
import { useState } from "react";

export default function UseStateHook() {
    const [count, setCount] = useState(0);

    const handleAdd = () => {
      setCount((prev) => prev + 1);
    };
    
    const handleSubtract = () => {
      setCount((prev) => prev - 1);
    }

  return (
    <div>
      <h1>useState</h1>
      <button
        onClick={handleSubtract}
        style={{ background: "#72a24d", height: "30px", width: "30px" }}
      >
        -
      </button>
      
      <span style={{ marginLeft: 10, marginRight: 10 }}>{count}</span>
      
      <button
        onClick={handleAdd}
        style={{ background: "#72a24d", height: "30px", width: "30px" }}
      >
        +
      </button>
    </div>
  );
}
