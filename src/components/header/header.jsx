import React, { useState,useEffect, useContext } from 'react';
import { Link,Routes,Route, useParams, useLocation } from 'react-router-dom';
import Home from '../Home/Home';
import { UserContext } from '../../Context/UserContext';

export default function Header(){

    const {name,setName} = useContext(UserContext)

    const data = useLocation();
    console.log(data.state.name);
    

    const [email,setEmail] = useState();
    const handleChange = (event)=>{
        console.log(event.target.value);
        setEmail(()=> event.target.value)
    }

    useEffect(()=>{
        console.log("Header");
        
    },[email])

    const {myname} = useParams();
    return(
       <>
       <h1>This Name is From User Context : {name}</h1>
        <label htmlFor="">Enter Email : </label>
        <input type="email" placeholder='Enter Email' value={email} onChange={handleChange}/>

        <h3>Entered Email : {email}</h3>

        <h1>Given Routing Name is : {myname}</h1>
       </>
    )
}