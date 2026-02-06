import React from 'react'
import Top from './component/Top.jsx'
import Middle from './component/Middle.jsx'
import { useState } from 'react'
import Footer from './component/Footer.jsx'
import Login from  './component/login.jsx'

const App = () => {
  const [state,setState]=useState(false)
  return (
    <div>
        <Top state={state} statefun={setState}/>
      {state?  
      
      <div>
      <Middle/>
       <Footer/>  </div> : <Login/>}
   

    </div>
  )
}

export default App

