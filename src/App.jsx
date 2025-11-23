import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Footers from './components/footer/footer'
import Header from './components/header/header'
import { Route ,Routes, Link, useNavigate } from 'react-router-dom'
import Home from './components/Home/Home'

function App() {
  const [name,setName] = useState("Aswin");

  const navigate = useNavigate();
  
  useEffect(()=>{
    firstCall();
    console.log("Method call");
    

    return () =>{
      console.log("Cleanup code");
      
    }
  },[])

  function firstCall(){
    let arr = ["One",2,"Three",4];
    console.log(arr);
  }
  
  const [urlName,SetUrlName] = useState('')
  const handleRedirect = ()=>{
    navigate(`/header/${urlName}`, {state:{name : urlName}})
  }

  const valueSet = (event) =>{
    const value = event.target.value;
    SetUrlName(value);
  }


  return (
    <>
      <h1>Aswin</h1>
      <Link to={'/footer'}>Footer Link</Link>
      <br />
      {/* <Link to={`/header/${urlName}`}>Header Link</Link> */}

      {/* <h1>Enter Name : </h1> */}
      <label htmlFor="">Name is : </label>
      <input type="text" value={urlName}  placeholder='Enter Name' onChange={valueSet} />
      <button onClick={handleRedirect}>Go To Header</button>

      <br />
      <Link to={'/'}>Home Page</Link>
      <br />

      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/footer' element={<Footers myname = {name} />}></Route>
        <Route path='/header/:myname' element={<Header/>}></Route>
      </Routes>
    </>
  )
}

export default App
