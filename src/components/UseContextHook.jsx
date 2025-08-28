import React from "react";
import { useState, useContext } from "react";
import { HookDemo } from "../AddContext.jsx";

export default function UseContextHook() {
    // const [count, setCount] = useState(0);

    const { count, setCount }=useContext(HookDemo);

    const handleAdd = () => {
      setCount((prev) => prev + 1);
    };

  return (
    <div style={{ marginTop: 60 }}>
      <h1>useContext:</h1>
      <button
        onClick={handleAdd}
        style={{ background: "#72a24d", height: "30px", width: "30px" }}
      >
        +
      </button>
      <span style={{ marginLeft: 10 }}>{count}</span>
    </div>
  );
}
