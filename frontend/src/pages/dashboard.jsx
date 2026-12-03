import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../components/api";

function Dashboard(){
    const location = useLocation();
   // const[userdataa,setUserdata]=useState("");
    
    //function displaydata(){
      // setUserdata(location.state);
       //console.log(userdata)
   //}

    const [userDataa,setUserdataa] = useState("")
    useEffect( () => {
        const getdata = async()=>{
            try {
              const token = localStorage.getItem("token")
              const response = await API.get("/api/users/getuserbyId",{
              headers:{
                Authorization: `Bearer ${token}`  
              }
            });
          if (response.data.success === true) {
            setUserdataa(response.data.data);
          } else {
            console.log(response.data.message);
          }
        } catch (error) {
          console.error(error.response.data);
        }
        }
        getdata()
      }, []);

    //const checkendpoint = async ()=>{
      //  const response = await API.get("/api/get")
        //console.log(response.data);
    //}

    return(
        <div>
            <button>Button1</button>
           {/*<button onClick={checkendpoint}>Button</button> */}
            <h2>Student Details</h2>

            <p>Name: {userDataa.name}</p>
            <p>Email: {userDataa.email}</p>
            <p>Age: {userDataa.age}</p>
            <p>Role: {userDataa.role}</p>
        </div>
    );
}

export default Dashboard;