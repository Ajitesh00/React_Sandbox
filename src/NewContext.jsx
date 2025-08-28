import { useState, createContext } from "react";

export const HookDemo1 = createContext();

const NewContext = ({children}) => {
    const [color, setColor] = useState("red");

  return (
    <HookDemo1.Provider value={{color, setColor}}>
        {children}
    </HookDemo1.Provider>
  )
}

export default NewContext;