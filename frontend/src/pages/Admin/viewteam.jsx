
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ViewTeam = () => {
    const [teams, setTeams] = useState([]);
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const getTeams = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5001/api/teams/getall",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setTeams(response.data.teams || []);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getTeams();
    }, []);

    const deleteTeam = async (id) => {
        if (!window.confirm("Are you sure you want to delete this team?")) {
            return;
        }

        try {
            const response = await axios.delete(
                `http://localhost:5001/api/teams/delete/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);
            getTeams();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to delete team"
            );
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-6xl mx-auto bg-white p-6 rounded-lg shadow">

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-semibold text-teal-700">
                        View Teams
                    </h2>

                    <button
                        onClick={() => navigate("/admin/addteam")}
                        className="bg-teal-700 text-white px-4 py-2 rounded"
                    >
                        Add Team
                    </button>
                </div>

                {teams.length === 0 ? (
                    <p className="text-slate-500">No teams found.</p>
                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full border-collapse border border-slate-300">

                            <thead className="bg-slate-200">
                                <tr>
                                    <th className="border p-3">Team Name</th>
                                    <th className="border p-3">Description</th>
                                    <th className="border p-3">Team Leader</th>
                                    <th className="border p-3">Members</th>
                                    <th className="border p-3">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {teams.map((team) => (
                                    <tr key={team._id}>

                                        <td className="border p-3">
                                            {team.teamName}
                                        </td>

                                        <td className="border p-3">
                                            {team.description}
                                        </td>

                                        <td className="border p-3">
                                            {team.teamLeader?.name || "N/A"}
                                        </td>

                                        <td className="border p-3">
                                            {team.members?.map((member) => (
                                                <div key={member._id}>
                                                    {member.name}
                                                </div>
                                            ))}
                                        </td>

                                        <td className="border p-3">
                                            <div className="flex gap-2">

                                                <button
                                                    onClick={() =>
                                                        navigate(`/admin/editteam/${team._id}`)
                                                    }
                                                    className="bg-blue-600 text-white px-3 py-1 rounded"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => deleteTeam(team._id)}
                                                    className="bg-red-600 text-white px-3 py-1 rounded"
                                                >
                                                    Delete
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                ))}
                            </tbody>

                        </table>

                    </div>
                )}

            </div>
        </div>
    );
};

export default ViewTeam;
