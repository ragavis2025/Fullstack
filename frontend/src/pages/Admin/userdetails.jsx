import { useState } from "react";
import { useEffect } from "react";
import API from "../../components/api";

function userDetails() {
    const [userData,setUserdata] = useState([])
    useEffect( () => {
        const getdata = async()=>{
            try {
              const token = localStorage.getItem("token")
          const response = await API.get("/api/users/getusers",{
            headers:{
              Authorization: `Bearer ${token}`  
            }
          });
          if (response.data.success === true) {
            setUserdata(response.data.data);
          } else {
            console.log(response.data.message);
          }
        } catch (error) {
          console.error(error.response.data);
        }
        }
        getdata()
      }, []);


    return ( 
        <div>
            <h1>Admin Dashboard Page</h1>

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
                    {userData.map((user,index)=>(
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

export default userDetails;