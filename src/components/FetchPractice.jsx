import React from 'react';
import { useState, useEffect } from 'react';

const FetchPractice = () => {

    const[data, setData] =useState([]);

    useEffect(()=> {
        const fetchData = async () => {
            fetch("https://dummyjson.com/products")
            .then((response)=>response.json())
            .then((json)=>setData(json.products))
            .catch((err)=>console.error("Error fetching data:", err));
        }
        fetchData();
    },[]);

  return (
    <div>
        <h1>Products</h1>
      <ul>
        {data.map((product) => (
            <>
          <li key={product.id}>{product.title}</li>
          <li key={product.id}>{product.price}</li>
          </>
        ))}
      </ul>
    </div>
  )
}

export default FetchPractice