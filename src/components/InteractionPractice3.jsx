import { useState,useEffect } from 'react';

const InteractionPractice3 = () => {

    const [data,setData] = useState([])

    useEffect( ()=> {
        fetch("https://dummyjson.com/quotes")
        .then((res)=>res.json())
        .then((json)=>setData(json.quotes))
        .catch((err)=>console.error(err));
    },[])

    return (
        <div>
            <ul>
                {data.map((quotes) => (
                    <li key={quotes.id}>{quotes.quote}</li>
                ))}
            </ul>
        </div>
    );
}

export default InteractionPractice3;