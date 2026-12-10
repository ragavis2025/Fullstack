
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditTeam = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const [users, setUsers] = useState([]);

    const [teamName, setTeamName] = useState("");
    const [description, setDescription] = useState("");
    const [teamLeader, setTeamLeader] = useState("");
    const [members, setMembers] = useState([""]);

    // GET USERS
    const getUsers = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5001/api/users/getusers",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUsers(
                (response.data.users || []).filter(
                    (user) => user.role === "user"
                )
            );

        } catch (error) {
            console.log(error);
        }
    };

    // GET TEAM DETAILS
    const getTeam = async () => {
        try {
            const response = await axios.get(
                `http://localhost:5001/api/teams/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const team = response.data.team;

            setTeamName(team.teamName);
            setDescription(team.description);
            setTeamLeader(team.teamLeader?._id || team.teamLeader);

            setMembers(
                team.members?.map((member) =>
                    member._id || member
                ) || [""]
            );

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getUsers();
        getTeam();
    }, [id]);

    const addMember = () => {
        setMembers([...members, ""]);
    };

    const removeMember = (index) => {
        setMembers(
            members.filter((_, i) => i !== index)
        );
    };

    const handleMemberChange = (index, value) => {
        const updatedMembers = [...members];
        updatedMembers[index] = value;
        setMembers(updatedMembers);
    };

    // UPDATE TEAM
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const selectedMembers = members.filter(
                (member) => member !== ""
            );

            if (!selectedMembers.includes(teamLeader)) {
                selectedMembers.push(teamLeader);
            }

            const response = await axios.put(
                `http://localhost:5001/api/teams/update/${id}`,
                {
                    teamName,
                    description,
                    teamLeader,
                    members: selectedMembers
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);
            navigate("/admin/viewteams");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to update team"
            );
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">

                <h2 className="text-2xl font-semibold text-teal-700 mb-6">
                    Edit Team
                </h2>

                <form onSubmit={handleSubmit}>

                    <label className="block mb-2 font-medium">
                        Team Name
                    </label>

                    <input
                        type="text"
                        value={teamName}
                        onChange={(e) => setTeamName(e.target.value)}
                        className="w-full border p-2 rounded mb-4"
                        required
                    />

                    <label className="block mb-2 font-medium">
                        Description
                    </label>

                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full border p-2 rounded mb-4"
                        required
                    />

                    <label className="block mb-2 font-medium">
                        Team Leader
                    </label>

                    <select
                        value={teamLeader}
                        onChange={(e) => setTeamLeader(e.target.value)}
                        className="w-full border p-2 rounded mb-4"
                        required
                    >
                        <option value="">Select Team Leader</option>

                        {users.map((user) => (
                            <option key={user._id} value={user._id}>
                                {user.name} - {user.email}
                            </option>
                        ))}
                    </select>

                    <label className="block mb-2 font-medium">
                        Team Members
                    </label>

                    {members.map((member, index) => {

                        const selectedMembers = members.filter(
                            (value) => value !== ""
                        );

                        return (
                            <div key={index} className="flex gap-2 mb-3">

                                <select
                                    value={member}
                                    onChange={(e) =>
                                        handleMemberChange(index, e.target.value)
                                    }
                                    className="flex-1 border p-2 rounded"
                                >
                                    <option value="">
                                        Select Member {index + 1}
                                    </option>

                                    {users.map((user) => (
                                        <option
                                            key={user._id}
                                            value={user._id}
                                            disabled={
                                                selectedMembers.includes(user._id) &&
                                                member !== user._id
                                            }
                                        >
                                            {user.name} - {user.email}
                                        </option>
                                    ))}
                                </select>

                                {members.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeMember(index)}
                                        className="bg-red-500 text-white px-3 rounded"
                                    >
                                        Remove
                                    </button>
                                )}

                            </div>
                        );
                    })}

                    <button
                        type="button"
                        onClick={addMember}
                        className="bg-slate-700 text-white px-4 py-2 rounded mb-5"
                    >
                        + Add Member
                    </button>

                    <div className="flex gap-3">

                        <button
                            type="submit"
                            className="bg-teal-700 text-white px-5 py-2 rounded"
                        >
                            Update Team
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/admin/viewteams")}
                            className="bg-slate-500 text-white px-5 py-2 rounded"
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>
        </div>
    );
};

export default EditTeam;
