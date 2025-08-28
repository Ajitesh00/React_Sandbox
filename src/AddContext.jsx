import React from 'react'
import { useState, createContext } from 'react'

export const HookDemo= createContext();

const AddContext = ({children}) => {
    const [count, setCount] = useState(1);

    return (
        <HookDemo.Provider value={{count, setCount}}>
            {children}
        </HookDemo.Provider>
    );
}

export default AddContext;