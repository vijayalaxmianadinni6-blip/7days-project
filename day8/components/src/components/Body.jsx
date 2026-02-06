import React from 'react'
import './All.css'

const Body = () => {
  return (
    <div>
      <div className='box'>

    <div className="wrapper">
      {/* LEFT SIDE */}
      <div className="left">
        <h2>Welcome Back</h2>
        <p>Please login to your account</p>

        <input type="email" placeholder="Email address" />
        <input type="password" placeholder="Password" />

        <div className="row">
          <span>Remember me</span>
          <span className="link">Forgot password?</span>
        </div>

        <button className="sign">Sign In</button>
        <button className="google">Sign in with Google</button>

        <p className="bottom">
          Don’t have an account? <b>Sign up</b>
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="right">
        <img src={img} alt="coffee" />
          </div>
         </div>
      
     </div>
    </div>
    );
   
  
}

export default Body
