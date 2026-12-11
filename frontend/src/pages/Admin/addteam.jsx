
import React, { useEffect, useState } from "react";
import API from "../../components/api";

const AddTeam = () => {

    const [users, setUsers] = useState([]);

    const [teamName, setTeamName] = useState("");
    const [description, setDescription] = useState("");
    const [teamLeader, setTeamLeader] = useState("");
    const [members, setMembers] = useState([""]);

    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem("token");

    // GET STUDENTS
    const getUsers = async () => {
        try {
            const response = await API.get(
                "/api/users/getusers",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log("Users API Response:", response.data);

            let userList = [];

            if (Array.isArray(response.data)) {
                userList = response.data;
            }
            else if (Array.isArray(response.data.users)) {
                userList = response.data.users;
            }
            else if (Array.isArray(response.data.data)) {
                userList = response.data.data;
            }
            else if (Array.isArray(response.data.data?.users)) {
                userList = response.data.data.users;
            }

            console.log("All Users:", userList);

            const studentUsers = userList.filter(
                (user) => user.role === "user"
            );

            console.log("Student Users:", studentUsers);

            setUsers(studentUsers);

        } catch (error) {
            console.log(
                error.response?.data || error.message
            );
        }
    };

    useEffect(() => {
        getUsers();
    }, []);

    // ADD MEMBER FIELD
    const addMember = () => {
        setMembers([...members, ""]);
    };

    // REMOVE MEMBER FIELD
    const removeMember = (index) => {
        const updatedMembers = members.filter(
            (_, i) => i !== index
        );

        setMembers(updatedMembers);
    };

    // HANDLE MEMBER CHANGE
    const handleMemberChange = (index, value) => {
        const updatedMembers = [...members];

        updatedMembers[index] = value;

        setMembers(updatedMembers);
    };

    // SUBMIT TEAM
    const handleSubmit = async (e) => {
        e.preventDefault();

        const selectedMembers = members.filter(
            (member) => member !== ""
        );

        // INCLUDE TEAM LEADER IN MEMBERS
        if (!selectedMembers.includes(teamLeader)) {
            selectedMembers.push(teamLeader);
        }

        // REMOVE DUPLICATE MEMBERS
        const uniqueMembers = [...new Set(selectedMembers)];

        try {
            setLoading(true);

            const response = await API.post(
                "/api/teams/add",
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

            // RESET FORM
            setTeamName("");
            setDescription("");
            setTeamLeader("");
            setMembers([""]);

        } catch (error) {

            console.log(
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Unable to create team"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow">

                <h2 className="text-2xl font-semibold text-teal-700 mb-6">
                    Add Team
                </h2>

                <form onSubmit={handleSubmit}>

                    {/* TEAM NAME */}
                    <div className="mb-4">

                        <label className="block mb-2 font-medium">
                            Team Name 
                        </label>

                        <input
                            type="text"
                            value={teamName}
                            onChange={(e) => setTeamName(e.target.value)}
                            placeholder="Enter team name"
                            className="w-full border border-slate-300 rounded p-3"
                            required
                        />

                    </div>

                    {/* DESCRIPTION */}
                    <div className="mb-4">

                        <label className="block mb-2 font-medium">
                            Description
                        </label>

                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Enter team description"
                            className="w-full border border-slate-300 rounded p-3"
                            required
                        />

                    </div>

                    {/* TEAM LEADER */}
                    <div className="mb-4">

                        <label className="block mb-2 font-medium">
                            Team Leader
                        </label>

                        <select
                            value={teamLeader}
                            onChange={(e) => setTeamLeader(e.target.value)}
                            className="w-full border border-slate-300 rounded p-3"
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
                                    {user.age ? ` (Age: ${user.age})` : ""}
                                </option>

                            ))}

                        </select>

                    </div>

                    {/* TEAM MEMBERS */}
                    <div className="mb-5">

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
                                            handleMemberChange(
                                                index,
                                                e.target.value
                                            )
                                        }
                                        className="flex-1 border border-slate-300 rounded p-3"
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
                                                {user.age ? ` (Age: ${user.age})` : ""}
                                            </option>

                                        ))}

                                    </select>

                                    {members.length > 1 && (

                                        <button
                                            type="button"
                                            onClick={() => removeMember(index)}
                                            className="bg-red-500 text-white px-4 rounded"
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
                            className="bg-slate-700 text-white px-4 py-2 rounded"
                        >
                            + Add Member
                        </button>

                    </div>

                    {/* STUDENT COUNT */}
                    <p className="text-sm text-slate-500 mb-4">
                        Available Students: {users.length}
                    </p>

                    {/* SUBMIT */}
                    <button
                        type="submit"
                        disabled={loading || users.length === 0}
                        className="w-full bg-teal-700 text-white py-3 rounded hover:bg-teal-800 disabled:bg-slate-400"
                    >
                        {loading ? "Creating Team..." : "Create Team"}
                    </button>

                </form>

            </div>

        </div>
    );
};

export default AddTeam;
