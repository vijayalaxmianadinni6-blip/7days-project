import React from 'react'
import './All.css'
const Top = ({state,statefun}) => {
  return (
    <div className='main-head'> 
        <div className='main-header'>
        <h1> ☕Viju Coffee☕</h1></div>


  <div className="text">
    <a  href="#Home">Home</a>
     <a  href="#Menu">Menu</a>
     <a  href="#Blog">Blog</a>
     <a  href="#Media">Media</a>
     <a  href="#Contact">Contact</a>
     <a  href="#🔍">🔍</a>
  </div>

  <div>
    <p> <button onClick={()=>statefun(!state)}>{state?"Logout":"Login"}</button></p>
  </div>
    </div>
  )
}

export default Top
