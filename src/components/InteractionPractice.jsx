import React from 'react';
import { useState } from 'react';

export default function InteractionPractice() {
    const [count, setCount] = useState(0);

    const handleAdd = () => {
        setCount((prev)=>prev+1);
    }

    const handleSubtract = () => {
        setCount((prev) => prev>0 ? prev-1 : 0);
    }

    return (
        <div style={{ marginTop: 20 }}>
            <button onClick={handleSubtract} style={{ background: "aqua", margin: 12, height: "30px", width: "30px" }}>
            -
            </button>
            <span>{count}</span>
            <button onClick={handleAdd} style={{ background: "lime", margin: 12, height: "30px", width: "30px" }}>
            +
            </button>
        </div>
    )
}