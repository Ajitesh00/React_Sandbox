import React from 'react'
import { useState, useReducer } from 'react';

const UseReducerHook = () => {

    const countReducer = (state,action)=>{
        switch(action.type){
            case 'increment':
                return state + 1;
            case 'decrement':
                return state - 1;
            case 'reset':
                return 0;
            default:
                return state;
        }
    }

    const [state,dispatch]=useReducer(countReducer,0);

  return (
    <div style={{ marginTop: 60 }}>
        <h2>useReducer:</h2>
        <button onClick={()=> dispatch({type: 'decrement'})} style={{ background: "#ff4d00ff", height: "30px", width: "30px" }}>
            -
        </button>
        <span style={{ marginLeft: 10, marginRight: 10 }}>{state}</span>
        <button onClick={()=> dispatch({type: 'increment'})} style={{ background: "#00ccffff", height: "30px", width: "30px" }}>
            +
        </button>
        <br />
        <button onClick={()=> dispatch({type: 'reset'})} style={{ marginTop: 10, background: "#ffffffff", height: "30px", width: "60px" }}>
            Reset
        </button>
    </div>
  )
}

export default UseReducerHook