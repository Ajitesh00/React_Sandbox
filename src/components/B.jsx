import React from 'react'
import { useState,useReducer } from 'react'


const B = ({sendMessage}) => {

    const[value1,setValue1]=useState("")

    const handleChange= (e) => {
        
        // dispatch({type:'input', value:e.target.value});
        console.log(e.target.value);
        setValue1(e.target.value);
        console.log(typeof(e.target.value));
        
    }

    const countReducer= (state,action) =>{

        const num = Number(value1);

    // If num is not a number, don't update state
    if (isNaN(num)) return state;

            switch(action.type){
                case 'increment':
                    return state+num;
                
                case 'decrement':
                    return state-num;

                case 'default':
                    return state;
            }
        }
    
    const [state, dispatch] =useReducer(countReducer,0);


  return (
    <div>
        <input type="text" placeholder='Enter value' onChange={handleChange} value={value1}></input>
        <br />
        <button onClick={()=>dispatch({type:"increment"})}>+</button>
        <span>{state}</span>
        <button onClick={()=>dispatch({type: "decrement"})}>-</button>
        <button onClick={ ()=> sendMessage(value1)}>Pass to Parent</button>
    </div>
  )
}

export default B