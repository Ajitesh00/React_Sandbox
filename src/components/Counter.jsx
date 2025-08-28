import { useState, useEffect } from 'react';

export default function Counter () {
    const [count, setCount] = useState(0);

    const handleAdd = () => {
        setCount((prev)=> prev + 1)
    }

    const handleSubtract = () => {
        setCount((prev) => prev -1);
    }

    return(
        <>
            <button onClick={handleSubtract}>-</button>
            <span>{count}</span>
            <button onClick={handleAdd}>+</button>
        </>
    )
}