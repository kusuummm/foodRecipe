import React, { useEffect, useState } from 'react'
import Modal from './Modal'
import InputForm from './InputForm'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  const [isOpen,setIsOpen]=useState(false)
  let token=localStorage.getItem("token")
  const [isLoggedIn,setIsLoggedIn]=useState(token ? true : false)
  let user=JSON.parse(localStorage.getItem("user"))

  useEffect(()=>{
    setIsLoggedIn(token ? true : false)
  },[token])

  const checkLogin=()=>{
    if(isLoggedIn){
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      setIsLoggedIn(false)

    }
    else{
      setIsOpen(true)
    }
  }

  return (
    <>
        <header>
            <h2>Food Blog</h2>
            <ul>
                <li><NavLink to="/">Home</NavLink></li>
                <li onClick={()=>!isLoggedIn && setIsOpen(true)}><NavLink to={ isLoggedIn ? "/myRecipe" : "/"}>My Recipe</NavLink></li>
                <li onClick={()=>!isLoggedIn && setIsOpen(true)}><NavLink to={ isLoggedIn ? "/favRecipe" : "/"}>Favourites</NavLink></li>
                <li onClick={checkLogin}><p className='login'>{ (isLoggedIn)? "Logout": "Login" }{user?.email ? `(${user?.email})` : ""}</p></li>
            </ul>
        </header>
       { (isOpen) && <Modal onClose={()=>setIsOpen(false)}><InputForm setIsOpen={()=>setIsOpen(false)}/></Modal>}
    </>
  )
}
