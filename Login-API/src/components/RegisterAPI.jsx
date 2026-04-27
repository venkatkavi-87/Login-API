import React, { useState } from "react";

function RegisterAPI() {


  const [user,setUser]=useState({})
  const handleUser =(e)=>{
    let name=e.target.name;
    let value=e.target.value;
    setUser({...user,[name]:value});
    
  }

  const handleLogin = async () => {
    try {
      const response = await fetch("#", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });

      

      if (response.ok) {
      alert("Login Successful...");
        console.log("Token:", data.token);
      } 
    } catch (error) {
      alert("Something went wrong...");
      console.error(error);
    }
  };
  return (
    <div className="container">
      <div className="card">
        <h1>Welcome Back</h1>
        <p className="subtitle">Please enter your details to sign in.</p>
  
        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={user.email || ""}
          onChange={handleUser}
        />
  
        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={user.password || ""}
          onChange={handleUser}
        />
  
        <div className="options">
          <div>
            <input type="checkbox" id="remember" />
            <label htmlFor="remember"> Remember me</label>
          </div>
          <span className="forgot">Forgot password?</span>
        </div>
  
        <button onClick={handleLogin}>Sign In</button>
  
        <p className="signup">
          Don't have an account? <span>Sign up</span>
        </p>
      </div>
    </div>
  );
 
}

export default RegisterAPI;