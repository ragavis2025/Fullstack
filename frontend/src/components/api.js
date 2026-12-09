import axios from "axios"
const API = axios.create({
    baseURL:"https://fullstack-v3gf.vercel.app"
})

export default API;