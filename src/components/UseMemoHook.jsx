import { useMemo, useState } from "react";

export default function UseMemoHook() {
    const [show, setShow] = useState(false);

    const [count, setCount] = useState({
        num:1,
        id:"abc"
    });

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

    const handleChange = useMemo( () => {
        for(let i=0; i<1000000000; i++) {
            // Simulating a heavy computation
            return count.num * 2;
        }
    },[count]); // Memoizing the computation based on count.num

    return (
        <div>
            <h2>useMemo:</h2>
            <button
                onClick={handleSubtract}
                style={{ background: "#72a24d", height: "30px", width: "30px" }}
            >
                -
            </button>
            
            <span style={{ marginLeft: 10, marginRight: show ? 0 : 10 }}>{count.num}</span>
            { show && <span style={{ marginRight: 10}}>{count.id}</span> }
            
            <button
                onClick={handleAdd}
                style={{ background: "#72a24d", height: "30px", width: "30px" }}
            >
                +
            </button>

            
            <p>{ handleChange }</p>
            <button onClick={() => setShow((prev)=>!prev) } >show</button>
        </div>
    );
}