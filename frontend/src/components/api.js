import axios from "axios"
const API = axios.create({
   // baseURL:"https://fullstack-v3gf.vercel.app"
    baseURL:"http://localhost:5001"

})

export default API;