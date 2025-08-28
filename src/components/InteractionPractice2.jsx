import { useState } from 'react';

export default function InteractionPractice2() {
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Name:", name);
        console.log("Email:", email);
    }
    
    return(
        <div style={{marginTop:60, display:"flex", flexDirection:"column", alignItems:"flex-start", gap:10}}>
            <input type='text' name='name' placeholder='Name'  onChange={(e)=>setName(e.target.value)}></input>
            <input type='email' name='email' placeholder='Email' onChange={(e)=>setEmail(e.target.value)}></input>
            <input type='password' name='password' placeholder='Password' onChange={(e)=>setPassword(e.target.value)}></input>
            <button onClick={handleSubmit}>Submit</button>

            <p>Name: {name}</p>
            <p>Email: {email}</p>
        </div>
    );
}