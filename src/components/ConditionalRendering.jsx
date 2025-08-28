import React from 'react';
import { useState } from 'react';

const ConditionalRendering = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleLogging = () => {
        setIsLoggedIn((prev) => !prev);
    }

  return (
    <div style={{ marginTop:60 }}>
        <h2>Conditional Rendering Example</h2>
        <button onClick = {handleLogging}>Click Me</button>
        { isLoggedIn ? <p>Logged In</p> : <p>Logged Out</p>}
    </div>
  )
}

export default ConditionalRendering;