
import React, { useState, useEffect } from "react";
import API from "../../components/api";

function UserDetails() {

    const [userData, setUserdata] = useState([]);

    useEffect(() => {

        const getdata = async () => {
            try {

                const token = localStorage.getItem("token");

                const response = await API.get("/api/users/getUsers", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                if (response.data.success === true) {
                    setUserdata(response.data.data);
                } else {
                    console.log(response.data.message);
                }

            } catch (error) {
                console.error(error.response?.data || error.message);
            }
        };

        getdata();

    }, []);


    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-6xl mx-auto bg-white p-6 rounded-lg shadow">

                <h1 className="text-2xl font-semibold text-teal-700 mb-6">
                    User Details
                </h1>

                <div className="overflow-x-auto">

                    <table className="w-full border-collapse border border-slate-300">

                        <thead>
                            <tr className="bg-slate-200">

                                <th className="border border-slate-300 p-3 text-left">
                                    S.No
                                </th>

                                <th className="border border-slate-300 p-3 text-left">
                                    User ID
                                </th>

                                <th className="border border-slate-300 p-3 text-left">
                                    Name
                                </th>

                                <th className="border border-slate-300 p-3 text-left">
                                    Email
                                </th>

                                <th className="border border-slate-300 p-3 text-left">
                                    Age
                                </th>

                            </tr>
                        </thead>

                        <tbody>

                            {userData.length === 0 ? (

                                <tr>
                                    <td
                                        colSpan="5"
                                        className="border border-slate-300 p-4 text-center text-slate-500"
                                    >
                                        No users found
                                    </td>
                                </tr>

                            ) : (

                                userData.map((user, index) => (

                                    <tr
                                        key={user._id}
                                        className="hover:bg-slate-50"
                                    >

                                        <td className="border border-slate-300 p-3">
                                            {index + 1}
                                        </td>

                                        <td className="border border-slate-300 p-3">
                                            {user._id}
                                        </td>

                                        <td className="border border-slate-300 p-3 font-medium">
                                            {user.name}
                                        </td>

                                        <td className="border border-slate-300 p-3">
                                            {user.email}
                                        </td>

                                        <td className="border border-slate-300 p-3">
                                            {user.age}
                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default UserDetails;
