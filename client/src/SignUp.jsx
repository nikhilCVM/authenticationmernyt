import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

const SignUp = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const handleSubmit = (e) => {
        e.preventDefault();
        
        axios.post('http://localhost:3000/register', {name, email, password})
        .then((res) => {
            console.log(res);
            alert("User Registered Successfully");
            navigate('/login');

        })
        .catch((err) => {
            console.log(err);
        });
    }
  return (
    <>
    <div>
        <form className="my-5" onSubmit={handleSubmit}>
        <h1 className="text-center">Sign Up</h1>
        <input type="text" placeholder="Enter your name" className="form-control my-2" onChange={(e)=>setName(e.target.value)} />
        <input type="email" placeholder="Enter your email" className="form-control my-2" onChange={(e)=>setEmail(e.target.value)} />
        <input type="password" placeholder="Enter your password" className="form-control my-2" onChange={(e)=>setPassword(e.target.value)} />
        <button className="btn btn-primary my-2" type="submit">Sign Up</button>
        </form>
        <p className="text-center">Already have an account? <a href="/login">Login</a></p>
        
    </div>
    </>
  )
}

export default SignUp