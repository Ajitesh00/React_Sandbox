import React from 'react'
import { useState, useEffect, useRef, useMemo, useContext } from "react";
import { HookDemo1 } from '../NewContext';

const Practice = () => {

    const [count, setCount]=useState(0);

    const [show, setShow] = useState(true);

    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    const { color, setColor } = useContext(HookDemo1);

    const handleSubtract = () => {
        setCount((prev) => prev-1);
    }

    const handleAdd = () => {
        setCount((prev) => prev+1);
    }

    const handleChange = () => {
        setShow((prev) => !prev);
    }

    useEffect(() => {
        console.log("Count changed:", count);

        //Cleanup
        return () => {
            console.log("For cleanup");
        }
    }, [count]);

    useEffect(() => {
        const handleResize = () => {
            setWindowWidth(window.innerWidth);
        }

        window.addEventListener("resize",handleResize);
    });



    // USEREF

    const renderRef=useRef(0);

    // useEffect(() => {
    //     setCount((prev) => prev + 1);
    // },[count]) // This will cause an infinite loop because it updates count on every render

    useEffect(() => {
        renderRef.current += 1;
    },[windowWidth]);


    const handleResult = useMemo(() => {
        for(let i=0;i<1000000000;i++){
            return count*2;
        }
    },[count]);

  return (
    <div>
        
        <button style={{ height:30, width:30, background: 'aqua' }} onClick={ handleSubtract }>-</button>
        { show && <span>{ count }</span> }
        <button style={{ height:30, width:30, background: 'aqua' }} onClick={ handleAdd }>+</button>
        <br />
        <button style={{marginTop:10}} onClick= { handleChange }>Show</button>
        <br />
        <h4 style={{marginTop:30}}>useEffect se Window Width: <strong>{windowWidth}px</strong></h4>
        <h3 style={{marginTop:30}}>useRef Render Count: {renderRef.current}</h3>
        <p>useMemo keeps the cache result for each value count: { handleResult }</p>
        <button onClick={() => setCount(0)}>Reset Count</button>
        <br />
        <button onClick={() => setColor((prev) => prev === "red" ? "blue" : "red")} style={{ marginTop: 30, background:  color , color: "white", height: 30, width: 100 }}>
            useContext
        </button>
    </div>
  )
}

export default Practice;