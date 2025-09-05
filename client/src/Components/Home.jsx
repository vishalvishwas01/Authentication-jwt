import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { handleError, handleSucess } from '../utils/utils';
import {ToastContainer} from 'react-toastify'

function Home() {
    const [loggedInUser, setLoggedInUser] = useState("");
    const [products, setProducts] = useState([]);   
    const navigate = useNavigate();

    useEffect(() => {
      setLoggedInUser(localStorage.getItem('name'));
    }, [])

    const handleLogOut = () =>{
        localStorage.removeItem('token');
        localStorage.removeItem('name');
        handleSucess('logout sucessfully');
        setTimeout(()=>{
            navigate('/login');
        },1000)
        setLoggedInUser("");
    }

    const fetchProducts = async() =>{
        try {
            const url = "http://localhost:8000/products";
            const headers = {
                headers:{
                    'Authorization':  localStorage.getItem('token')
                }
            }
            const response = await fetch(url, headers);
            const result = await response.json();
            setProducts(result);
        } catch (error) {
            handleError(error)
        }
    }

    useEffect(()=>{
        fetchProducts();
    },[])
    

  return (
    <div>
        <h1>Home</h1>
      <h1>{loggedInUser}</h1>
      <div>
        {products?.map((items, index)=>(
            <ul key={index} className='border-2'>
                <li>{items.name}</li>
                <li>{items.price}</li>
            </ul>
        ))}
      </div>
      <button onClick={handleLogOut}>LogOut</button>
       <ToastContainer/>
    </div>
  )
}

export default Home
