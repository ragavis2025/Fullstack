
import React, { useEffect, useState } from "react";
import API from "../../components/api";

function AddTask() {

    const [users, setUsers] = useState([]);
    const [teams, setTeams] = useState([]);

    const [assignmentType, setAssignmentType] = useState("");
    const [selectedUser, setSelectedUser] = useState("");
    const [selectedTeam, setSelectedTeam] = useState("");

    const [teamMembers, setTeamMembers] = useState([]);
    const [taskDetails, setTaskDetails] = useState({});

    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem("token");


    // GET ALL USERS
    const getUsers = async () => {
        try {
            const response = await API.get("/api/users/getUsers", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            console.log("Users response:", response.data);

            setUsers(response.data.data || []);

        } catch (error) {
            console.log(
                "Error fetching users:",
                error.response?.data || error.message
            );
        }
    };


    // GET ALL TEAMS
    const getTeams = async () => {
        try {
            const response = await API.get("/api/teams/getall", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            console.log("Teams response:", response.data);

            setTeams(
                response.data.teams ||
                response.data.data ||
                []
            );

        } catch (error) {
            console.log(
                "Error fetching teams:",
                error.response?.data || error.message
            );
        }
    };


    // LOAD USERS AND TEAMS
    useEffect(() => {
        getUsers();
        getTeams();
    }, []);


    // HANDLE ASSIGNMENT TYPE CHANGE
    const handleTypeChange = (e) => {

        setAssignmentType(e.target.value);

        setSelectedUser("");
        setSelectedTeam("");
        setTeamMembers([]);
        setTaskDetails({});
    };


    // SELECT TEAM
    const handleTeamChange = (e) => {

        const teamId = e.target.value;

        setSelectedTeam(teamId);

        const selected = teams.find(
            (team) => team._id === teamId
        );

        if (selected && selected.members) {

            setTeamMembers(selected.members);

            const details = {};

            selected.members.forEach((member) => {

                const memberId =
                    typeof member === "object" ? member._id : member;

                details[memberId] = {
                    title: "",
                    description: "",
                    dueDate: ""
                };

            });

            setTaskDetails(details);

        } else {

            setTeamMembers([]);
            setTaskDetails({});

        }
    };


    // HANDLE TEAM MEMBER TASK INPUT
    const handleTaskChange = (memberId, field, value) => {

        setTaskDetails((previous) => ({
            ...previous,
            [memberId]: {
                ...previous[memberId],
                [field]: value
            }
        }));
    };


    // ADD INDIVIDUAL TASK
    const handleIndividualSubmit = async (e) => {

        e.preventDefault();

        const form = e.target;

        try {

            setLoading(true);

            const response = await API.post(
                "/api/tasks/add",
                {
                    assignmentType: "Individual",
                    assignedTo: selectedUser,
                    title: form.title.value,
                    description: form.description.value,
                    dueDate: form.dueDate.value
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message || "Task added successfully!");

            setSelectedUser("");
            form.reset();

        } catch (error) {

            console.log(
                "Error adding individual task:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );

        } finally {

            setLoading(false);

        }
    };


    // ADD SEPARATE TASK FOR EVERY TEAM MEMBER
    const handleTeamSubmit = async (e) => {

        e.preventDefault();

        if (teamMembers.length === 0) {
            alert("No members found in this team.");
            return;
        }

        try {

            setLoading(true);

            // CHECK ALL MEMBER TASK DETAILS
            for (const member of teamMembers) {

                const memberId =
                    typeof member === "object" ? member._id : member;

                const task = taskDetails[memberId];

                if (
                    !task ||
                    !task.title.trim() ||
                    !task.description.trim() ||
                    !task.dueDate
                ) {
                    alert("Please fill all task details for every member.");
                    return;
                }
            }


            // SAVE EACH MEMBER TASK SEPARATELY
            for (const member of teamMembers) {

                const memberId =
                    typeof member === "object" ? member._id : member;

                const task = taskDetails[memberId];

                await API.post(
                    "/api/tasks/add",
                    {
                        assignmentType: "Team",
                        team: selectedTeam,
                        assignedTo: memberId,
                        title: task.title,
                        description: task.description,
                        dueDate: task.dueDate
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

            }

            alert("Tasks added successfully for all team members!");

            setSelectedTeam("");
            setTeamMembers([]);
            setTaskDetails({});

        } catch (error) {

            console.log(
                "Error adding team tasks:",
                error.response?.data || error.message
            );

            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );

        } finally {

            setLoading(false);

        }
    };


    return (

        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow">

                <h2 className="text-2xl font-semibold text-teal-700 mb-6">
                    Add Task
                </h2>


                {/* ASSIGNMENT TYPE */}
                <div className="mb-6">

                    <label className="block mb-1 font-medium">
                        Assign Task To
                    </label>

                    <select
                        value={assignmentType}
                        onChange={handleTypeChange}
                        className="w-full border border-slate-300 p-2 rounded"
                    >

                        <option value="">
                            Select Assignment Type
                        </option>

                        <option value="Individual">
                            Individual
                        </option>

                        <option value="Team">
                            Team
                        </option>

                    </select>

                </div>


                {/* INDIVIDUAL TASK */}
                {assignmentType === "Individual" && (

                    <form
                        onSubmit={handleIndividualSubmit}
                        className="space-y-4"
                    >

                        <div>

                            <label className="block mb-1 font-medium">
                                Select Individual
                            </label>

                            <select
                                value={selectedUser}
                                onChange={(e) => setSelectedUser(e.target.value)}
                                className="w-full border border-slate-300 p-2 rounded"
                                required
                            >

                                <option value="">
                                    Select User
                                </option>

                                {users
                                    .filter((user) => user.role === "user")
                                    .map((user) => (

                                        <option
                                            key={user._id}
                                            value={user._id}
                                        >
                                            {user.name} - {user.email}
                                        </option>

                                    ))}

                            </select>

                            {users.length === 0 && (
                                <p className="text-red-500 text-sm mt-1">
                                    No users received from backend.
                                </p>
                            )}

                            {users.length > 0 &&
                                users.filter((user) => user.role === "user").length === 0 && (
                                    <p className="text-red-500 text-sm mt-1">
                                        No users with role "user" found.
                                    </p>
                                )}

                        </div>


                        <div>

                            <label className="block mb-1 font-medium">
                                Task Title
                            </label>

                            <input
                                type="text"
                                name="title"
                                placeholder="Enter task title"
                                className="w-full border border-slate-300 p-2 rounded"
                                required
                            />

                        </div>


                        <div>

                            <label className="block mb-1 font-medium">
                                Description
                            </label>

                            <textarea
                                name="description"
                                placeholder="Enter task description"
                                className="w-full border border-slate-300 p-2 rounded"
                                required
                            />

                        </div>


                        <div>

                            <label className="block mb-1 font-medium">
                                Due Date
                            </label>

                            <input
                                type="date"
                                name="dueDate"
                                min={new Date().toISOString().split("T")[0]}
                                className="w-full border border-slate-300 p-2 rounded"
                                required
                            />

                        </div>


                        <button
                            type="submit"
                            disabled={loading || !selectedUser}
                            className="w-full bg-teal-700 text-white py-2 rounded hover:bg-teal-800 disabled:bg-slate-400"
                        >
                            {loading ? "Adding Task..." : "Add Individual Task"}
                        </button>

                    </form>

                )}


                {/* TEAM TASK */}
                {assignmentType === "Team" && (

                    <div>

                        <div className="mb-6">

                            <label className="block mb-1 font-medium">
                                Select Team
                            </label>

                            <select
                                value={selectedTeam}
                                onChange={handleTeamChange}
                                className="w-full border border-slate-300 p-2 rounded"
                            >

                                <option value="">
                                    Select Team
                                </option>

                                {teams.map((team) => (

                                    <option
                                        key={team._id}
                                        value={team._id}
                                    >
                                        {team.teamName}
                                    </option>

                                ))}

                            </select>

                            {teams.length === 0 && (
                                <p className="text-red-500 text-sm mt-1">
                                    No teams received from backend.
                                </p>
                            )}

                        </div>


                        {teamMembers.length > 0 && (

                            <form onSubmit={handleTeamSubmit}>

                                <h3 className="text-xl font-semibold text-teal-700 mb-4">
                                    Assign Individual Tasks to Team Members
                                </h3>


                                {teamMembers.map((member, index) => (

                                    <div
                                        key={
                                            typeof member === "object"
                                                ? member._id
                                                : member
                                        }
                                        className="border border-slate-300 rounded-lg p-5 mb-5"
                                    >

                                        <h4 className="text-lg font-semibold text-teal-700 mb-4">
                                            Member {index + 1}: {
                                                typeof member === "object"
                                                    ? member.name
                                                    : member
                                            }
                                        </h4>


                                        <div className="space-y-4">

                                            <div>

                                                <label className="block mb-1 font-medium">
                                                    Task Title
                                                </label>

                                                <input
                                                    type="text"
                                                    value={
                                                        taskDetails[
                                                            typeof member === "object"
                                                                ? member._id
                                                                : member
                                                        ]?.title || ""
                                                    }
                                                    onChange={(e) =>
                                                        handleTaskChange(
                                                            typeof member === "object"
                                                                ? member._id
                                                                : member,
                                                            "title",
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Enter task title"
                                                    className="w-full border border-slate-300 p-2 rounded"
                                                    required
                                                />

                                            </div>


                                            <div>

                                                <label className="block mb-1 font-medium">
                                                    Description
                                                </label>

                                                <textarea
                                                    value={
                                                        taskDetails[
                                                            typeof member === "object"
                                                                ? member._id
                                                                : member
                                                        ]?.description || ""
                                                    }
                                                    onChange={(e) =>
                                                        handleTaskChange(
                                                            typeof member === "object"
                                                                ? member._id
                                                                : member,
                                                            "description",
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Enter task description"
                                                    className="w-full border border-slate-300 p-2 rounded"
                                                    required
                                                />

                                            </div>


                                            <div>

                                                <label className="block mb-1 font-medium">
                                                    Due Date
                                                </label>

                                                <input
                                                    type="date"
                                                    value={
                                                        taskDetails[
                                                            typeof member === "object"
                                                                ? member._id
                                                                : member
                                                        ]?.dueDate || ""
                                                    }
                                                    min={new Date().toISOString().split("T")[0]}
                                                    onChange={(e) =>
                                                        handleTaskChange(
                                                            typeof member === "object"
                                                                ? member._id
                                                                : member,
                                                            "dueDate",
                                                            e.target.value
                                                        )
                                                    }
                                                    className="w-full border border-slate-300 p-2 rounded"
                                                    required
                                                />

                                            </div>

                                        </div>

                                    </div>

                                ))}


                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-teal-700 text-white py-2 rounded hover:bg-teal-800 disabled:bg-slate-400"
                                >
                                    {loading ? "Adding Tasks..." : "Add Tasks for All Members"}
                                </button>

                            </form>

                        )}


                        {selectedTeam && teamMembers.length === 0 && (
                            <p className="text-red-500">
                                No members found for this team.
                            </p>
                        )}

                    </div>

                )}

            </div>

        </div>

    );

}

export default AddTask;
