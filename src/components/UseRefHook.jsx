import React from "react";
import { useState, useEffect, useRef } from "react";

export default function UseRefHook() {
    const [count, setCount] = useState(0);

    const renderRef = useRef(0);

    useEffect(() => {
        renderRef.current += 1;
    },);

    const handleAdd = () => {
      setCount((prev) => prev + 1);
    };
    
    const handleSubtract = () => {
      setCount((prev) => prev - 1);
    }

  return (
    <div style={{ marginTop: 60 }}>
      <h2>useRef:</h2>
      <button
        onClick={handleSubtract}
        style={{ background: "#72a24d", height: "30px", width: "30px" }}
      >
        -
      </button>
      <span style={{ marginLeft: 10, marginRight:10 }}>{count}</span>
      <button
        onClick={handleAdd}
        style={{ background: "#72a24d", height: "30px", width: "30px" }}
      >
        +
      </button>

      <h3>Render Count: {renderRef.current}</h3>
      <p>useRef holds a mutable value that doesn't trigger a re-render when changed.</p>
    </div>
  );
}
