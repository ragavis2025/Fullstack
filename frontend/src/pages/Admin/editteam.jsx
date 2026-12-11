
import React, { useEffect, useState } from "react";
import API from "../../components/api";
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

    const [loading, setLoading] = useState(true);

    // GET USERS
    const getUsers = async () => {
        try {

            const response = await API.get(
                "/api/users/getUsers",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log("Users:", response.data);

            setUsers(
                (response.data.data || []).filter(
                    (user) => user.role === "user"
                )
            );

        } catch (error) {
            console.log("Error fetching users:", error.response?.data || error.message);
        }
    };


    // GET TEAM DETAILS
    const getTeam = async () => {
        try {

            const response = await API.get(
                `/api/teams/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const team = response.data.team;

            setTeamName(team.teamName);
            setDescription(team.description);

            setTeamLeader(
                team.teamLeader?._id || team.teamLeader || ""
            );

            setMembers(
                team.members?.map((member) =>
                    member._id || member
                ) || [""]
            );

        } catch (error) {
            console.log("Error fetching team:", error.response?.data || error.message);
            alert(error.response?.data?.message || "Unable to fetch team details");
        }
    };


    useEffect(() => {

        const loadDetails = async () => {
            setLoading(true);

            await Promise.all([
                getUsers(),
                getTeam()
            ]);

            setLoading(false);
        };

        loadDetails();

    }, [id]);


    // ADD MEMBER
    const addMember = () => {
        setMembers([...members, ""]);
    };


    // REMOVE MEMBER
    const removeMember = (index) => {

        setMembers(
            members.filter((_, i) => i !== index)
        );
    };


    // HANDLE MEMBER CHANGE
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

            // REMOVE DUPLICATE MEMBERS
            const uniqueMembers = [...new Set(selectedMembers)];

            // TEAM LEADER MUST BE A MEMBER
            if (!uniqueMembers.includes(teamLeader)) {
                uniqueMembers.push(teamLeader);
            }

            if (uniqueMembers.length === 0 || !teamLeader) {
                alert("Please select a team leader and members");
                return;
            }

            const response = await API.put(
                `/api/teams/update/${id}`,
                {
                    teamName,
                    description,
                    teamLeader,
                    members: uniqueMembers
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

            console.log("Update error:", error.response?.data || error.message);

            alert(
                error.response?.data?.message ||
                "Unable to update team"
            );
        }
    };


    if (loading) {
        return (
            <div className="min-h-screen bg-slate-100 p-6 text-center">
                Loading team details...
            </div>
        );
    }


    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">

                <h2 className="text-2xl font-semibold text-teal-700 mb-6">
                    Edit Team
                </h2>

                <form onSubmit={handleSubmit}>

                    {/* TEAM NAME */}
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


                    {/* DESCRIPTION */}
                    <label className="block mb-2 font-medium">
                        Description
                    </label>

                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full border p-2 rounded mb-4"
                        required
                    />


                    {/* TEAM LEADER */}
                    <label className="block mb-2 font-medium">
                        Team Leader
                    </label>

                    <select
                        value={teamLeader}
                        onChange={(e) => setTeamLeader(e.target.value)}
                        className="w-full border p-2 rounded mb-4"
                        required
                    >

                        <option value="">
                            Select Team Leader
                        </option>

                        {users.map((user) => (

                            <option
                                key={user._id}
                                value={user._id}
                            >
                                {user.name} - {user.email}
                            </option>

                        ))}

                    </select>


                    {/* TEAM MEMBERS */}
                    <label className="block mb-2 font-medium">
                        Team Members
                    </label>

                    {members.map((member, index) => {

                        const selectedMembers = members.filter(
                            (value) => value !== ""
                        );

                        return (

                            <div
                                key={index}
                                className="flex gap-2 mb-3"
                            >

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


                    {/* ADD MEMBER */}
                    <button
                        type="button"
                        onClick={addMember}
                        className="bg-slate-700 text-white px-4 py-2 rounded mb-5"
                    >
                        + Add Member
                    </button>


                    {/* BUTTONS */}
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
