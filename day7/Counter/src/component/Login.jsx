import React from 'react'
import'./All.css'
const Login = () => {
  return (

    <div className='main1'>
    <div className='main-Box'>
      <div className='Box'>
        <div className='Box1'>
            <h1>Login from</h1>
            <label htmlFor="">Username</label><br />
            <input type="text" placeholder='Enter your name'/><br />
             <label htmlFor="">Email</label><br />
            <input type="text" placeholder='Enter your email'/><br />
             <label htmlFor="">Password</label><br />
            <input type="text" placeholder='Enter your password'/><br />
            <button>Submit</button>
        </div>
      </div>
    </div>
    </div>
  )
}

export default Login
