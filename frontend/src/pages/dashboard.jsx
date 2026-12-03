import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import API from "../components/api";
import {jwtDecode} from "jwt-decode"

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

            <table>
                <thead>
                    <tr>
                        <th>S.No</th>
                        <th>User _id</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                    </tr>
                </thead>
                <tbody>
                    {userDataa.map((user,index)=>(
                        <tr key={user._id}>
                            <td>{index+1}</td>
                            <td>{user._id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.age}</td>

                        </tr>

                    ))
                }
                </tbody>
            </table>
        </div>
    );
}

export default Dashboard;