import { useState } from "react";
import { useNavigate} from "react-router-dom";
import API from "../components/api";
import {jwtDecode} from "jwt-decode";
function Login() { 
  const [loginData,setLogindata]=useState({
     email:"",
     password:""
  })
  function handleChange(e) {
  setLogindata({
    ...loginData,
    [e.target.name]: e.target.value
  });
  }
  const navigate=useNavigate();
  const handleSubmit = async (event) => {
    event.preventDefault();
    try{
      const response = await API.post("/api/auth/login", loginData)
      if(response.data.success === true){
        
        localStorage.setItem("token", response.data.token)
        const decode = jwtDecode(response.data.token)
        console.log(decode)
        if(decode.role === "admin"){
          alert("login success");
          navigate("/admin/dashboard", {state: response.data.user})
        }else{
          alert("login success");
          navigate("/user/dashboard", {state: response.data.user})
        }
      }
    } catch(error){
      console.log(error.response.data);
    }
  };
  return(
    <div className="min-h-screen flex items-center justify-center bg-bg-emerald-100/60 p-4">
    <form onSubmit={handleSubmit} className="w-full max-w-xs p-4 bg-white rounded-xl border-2 border-black shadow-lg space-y-3">
      <h1 className="text-emerald-700 font-bold text-2xl text-center ">Login Page</h1>
      <label htmlFor="name" className="block text-m font-bold text-emerald-700 mb-1">Email :</label>
      <input type="email" id="name" required placeholder="Enter your email" name="email" onChange={handleChange} className="w-full px-3.5 py-2 text-sm text-black placeholder:text-gray-500 bg-white border-2 border-black rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/30" />
      <label htmlFor="password" className="block text-m font-bold text-emerald-700 mb-1">Password :</label>
      <input type="password" id="password" required placeholder="Enter your password" name="password"  onChange={handleChange} className="w-full px-3.5 py-2 text-sm text-black placeholder:text-gray-500 bg-white border-2 border-black rounded-lg focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/30" />
      <button type="submit" className="w-full bg-emerald-600 text-white block text-sm font-bold mb-1 px-4 py-2.5 rounded-lg">Login to dashboard</button>   
    </form>
    </div>
  );
}
export default Login;