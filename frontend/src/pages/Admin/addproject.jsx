
import React, { useEffect, useState } from "react";
import API from "../../components/api";

function AddProject() {

    const [project, setProject] = useState({
        projectName: "",
        description: "",
        teamLeader: "",
        teamMembers: [""]
    });

    const [users, setUsers] = useState([]);

    const token = localStorage.getItem("token");

    useEffect(() => {
        getUsers();
    }, []);

    const getUsers = async () => {
        try {
            const response = await API.get("/api/users/getusers", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const userList = Array.isArray(response.data)
                ? response.data
                : response.data.users || response.data.data || [];

            setUsers(userList.filter(user => user.role === "user"));

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    const handleChange = (e) => {
        setProject({
            ...project,
            [e.target.name]: e.target.value
        });
    };

    const handleMemberChange = (index, value) => {
        const updatedMembers = [...project.teamMembers];

        updatedMembers[index] = value;

        setProject({
            ...project,
            teamMembers: updatedMembers
        });
    };

    const addMember = () => {
        setProject({
            ...project,
            teamMembers: [...project.teamMembers, ""]
        });
    };

    const removeMember = (index) => {
        const updatedMembers = project.teamMembers.filter(
            (member, i) => i !== index
        );

        setProject({
            ...project,
            teamMembers: updatedMembers
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const selectedMembers = project.teamMembers.filter(
            member => member !== ""
        );

        const projectData = {
            ...project,
            teamMembers: selectedMembers
        };

        try {
            const response = await API.post(
                "/api/projects/add",
                projectData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            setProject({
                projectName: "",
                description: "",
                teamLeader: "",
                teamMembers: [""]
            });

        } catch (error) {
            console.log(error.response?.data || error.message);
            alert(error.response?.data?.message || "Project creation failed");
        }
    };

    return (
        <div className="max-w-xl mx-auto mt-10 bg-white p-6 rounded-lg shadow">

            <h2 className="text-2xl font-bold text-teal-700 mb-6">
                Add Project
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                <div>
                    <label>Project Name</label>
                    <input
                        type="text"
                        name="projectName"
                        value={project.projectName}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <div>
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={project.description}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <div>
                    <label>Team Leader</label>
                    <select
                        name="teamLeader"
                        value={project.teamLeader}
                        onChange={handleChange}
                        className="w-full border p-2 rounded"
                        required
                    >
                        <option value="">Select Team Leader</option>

                        {users.map(user => (
                            <option key={user._id} value={user._id}>
                                {user.name} - {user.email}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="font-semibold">Team Members</label>

                    {project.teamMembers.map((member, index) => (
                        <div key={index} className="mt-3">

                            <div className="flex justify-between mb-1">
                                <label>Member {index + 1}</label>

                                {project.teamMembers.length > 1 && (
                                    <button
                                        type="button"
                                        onClick={() => removeMember(index)}
                                        className="text-red-600 text-sm"
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>

                            <select
                                value={member}
                                onChange={(e) =>
                                    handleMemberChange(index, e.target.value)
                                }
                                className="w-full border p-2 rounded"
                                required
                            >
                                <option value="">Select Member</option>

                                {users.map(user => (
                                    <option
                                        key={user._id}
                                        value={user._id}
                                        disabled={
                                            project.teamMembers.includes(user._id) &&
                                            member !== user._id
                                        }
                                    >
                                        {user.name} - {user.email}
                                    </option>
                                ))}
                            </select>

                        </div>
                    ))}

                    <button
                        type="button"
                        onClick={addMember}
                        className="mt-4 border border-teal-700 text-teal-700 px-4 py-2 rounded"
                    >
                        + Add Member
                    </button>
                </div>

                <button
                    type="submit"
                    className="w-full bg-teal-700 text-white py-2 rounded"
                >
                    Create Project
                </button>

            </form>
        </div>
    );
}

export default AddProject;
