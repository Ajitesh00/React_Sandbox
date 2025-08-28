import React from "react";
import { useState, useCallback } from "react";

const Child = ( {handleChange, setShow} ) => {
    console.log("child ran");
    return(
        <>
            <p>{ handleChange() }</p>
            <button onClick={() => setShow(prev => !prev)}>Toggle Show</button>
        </>
    )
}

export default function UseCallbackHook() {
    const [count, setCount] = useState({
        num: 0,
        id: "abc"
    });


    const handleChange = () => {
        return count.num*2;
    }


    const [show, setShow] = useState(false);

    const handleAdd = () =>{
        setCount((prev) => {
            return {
                ...prev,
                num: prev.num + 1
            }
        });
    };

    const handleSubtract = () =>{
        setCount((prev) => {
            return {
                ...prev,
                num:prev.num-1
            }
        });
    };

  return (
    <div style={{ marginTop: 80 }}>
      <h1>useCallback</h1>
      <button
        onClick={handleSubtract}
        style={{ background: "#72a24d", height: "30px", width: "30px" }}
      >
        -
      </button>
      
      <span style={{ marginLeft: 10, marginRight: 10 }}>{count.num}</span>
      { show && <span style={{ marginRight: 10 }}>{count.id}</span> }
      
      <button
        onClick={handleAdd}
        style={{ background: "#72a24d", height: "30px", width: "30px" }}
      >
        +
      </button>
      <Child handleChange={handleChange} setShow={setShow} />
    </div>
  );
}