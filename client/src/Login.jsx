import {useState} from 'react'
import React from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

const Login = () => {
   
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    
    const handleSubmit = (e) => {
        console.log("oreyyyyy?");
        e.preventDefault();
        axios.post('http://localhost:3000/login', {email, password})
        
        .then((res) => {
            console.log(res);
            console.log("did you enter the login page?");
            if(res.data==="success"){
                
                navigate('/'); // Redirect to home or dashboard after login
            }
            alert("User Logged In Successfully");


           
        })
        .catch((err) => {
    if (err.response) {
        // Server responded with a status code outside 2xx
        console.log("Server error:", err.response.data);
        console.log("Status:", err.response.status);
        console.log("Headers:", err.response.headers);
    } else if (err.request) {
        // No response received
        console.log("No response received:", err.request);
    } else {
        // Other errors
        console.log("Axios error:", err.message);
    }
});
        
    }
  return (
    <>
    <div>
        <form className="my-5" onSubmit={handleSubmit}>
        <h1 className="text-center">Login</h1>
       
        <input type="email" placeholder="Enter your email" className="form-control my-2" onChange={(e)=>setEmail(e.target.value)} />
        <input type="password" placeholder="Enter your password" className="form-control my-2" onChange={(e)=>setPassword(e.target.value)} />
        <button className="btn btn-primary my-2" type="submit">Login</button>
        </form>
        <p className="text-center">New User <a href="/register">SignUp</a></p>
        
    </div>
    </>
  )
}



export default Login