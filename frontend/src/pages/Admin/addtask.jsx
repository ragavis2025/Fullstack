
import React, { useEffect, useState } from "react";
import API from "../../components/api";

function AddTask() {

    const [projects, setProjects] = useState([]);

    const [task, setTask] = useState({
        title: "",
        description: "",
        project: "",
        assignedTo: "",
        dueDate: ""
    });

    const [loading, setLoading] = useState(false);

    const token = localStorage.getItem("token");

    // GET ALL PROJECTS
    const getProjects = async () => {
        try {
            const response = await API.get(
                "/api/projects/getall",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setProjects(response.data.projects || []);

        } catch (error) {
            console.log(error.response?.data || error.message);

            alert("Failed to fetch projects");
        }
    };

    useEffect(() => {
        getProjects();
    }, []);

    // GET SELECTED PROJECT
    const selectedProject = projects.find(
        (item) => item._id === task.project
    );

    // GET TEAM MEMBERS OF SELECTED PROJECT
    const teamMembers = selectedProject?.team?.members || [];

    // HANDLE INPUT CHANGE
    const handleChange = (e) => {

        const { name, value } = e.target;

        setTask({
            ...task,
            [name]: value,

            // RESET ASSIGNED USER WHEN PROJECT CHANGES
            ...(name === "project" && {
                assignedTo: ""
            })
        });
    };

    // ADD TASK
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            setLoading(true);

            const response = await API.post(
                "/api/tasks/add",
                {
                    title: task.title,
                    description: task.description,
                    project: task.project,
                    assignedTo: task.assignedTo,
                    dueDate: task.dueDate
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            // RESET FORM
            setTask({
                title: "",
                description: "",
                project: "",
                assignedTo: "",
                dueDate: ""
            });

        } catch (error) {

            console.log(error.response?.data || error.message);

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

            <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow">

                <h2 className="text-2xl font-semibold text-teal-700 mb-6">
                    Add Task
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* TASK TITLE */}
                    <div>

                        <label className="block mb-1 font-medium">
                            Task Title
                        </label>

                        <input
                            type="text"
                            name="title"
                            value={task.title}
                            onChange={handleChange}
                            placeholder="Enter task title"
                            className="w-full border border-slate-300 p-2 rounded"
                            required
                        />

                    </div>

                    {/* DESCRIPTION */}
                    <div>

                        <label className="block mb-1 font-medium">
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={task.description}
                            onChange={handleChange}
                            placeholder="Enter task description"
                            className="w-full border border-slate-300 p-2 rounded"
                            required
                        />

                    </div>

                    {/* SELECT PROJECT */}
                    <div>

                        <label className="block mb-1 font-medium">
                            Select Project
                        </label>

                        <select
                            name="project"
                            value={task.project}
                            onChange={handleChange}
                            className="w-full border border-slate-300 p-2 rounded"
                            required
                        >

                            <option value="">
                                Select Project
                            </option>

                            {projects.map((project) => (

                                <option
                                    key={project._id}
                                    value={project._id}
                                >
                                    {project.projectName}
                                </option>

                            ))}

                        </select>

                        {projects.length === 0 && (
                            <p className="text-red-500 text-sm mt-1">
                                No projects available. Create a project first.
                            </p>
                        )}

                    </div>

                    {/* DISPLAY SELECTED TEAM */}
                    {selectedProject && (
                        <div>

                            <label className="block mb-1 font-medium">
                                Project Team
                            </label>

                            <input
                                type="text"
                                value={selectedProject.team?.teamName || "No team assigned"}
                                className="w-full border border-slate-300 p-2 rounded bg-slate-100"
                                readOnly
                            />

                        </div>
                    )}

                    {/* ASSIGN TO */}
                    <div>

                        <label className="block mb-1 font-medium">
                            Assign To
                        </label>

                        <select
                            name="assignedTo"
                            value={task.assignedTo}
                            onChange={handleChange}
                            className="w-full border border-slate-300 p-2 rounded"
                            required
                            disabled={!task.project || teamMembers.length === 0}
                        >

                            <option value="">
                                Select Team Member
                            </option>

                            {teamMembers.map((user) => (

                                <option
                                    key={user._id}
                                    value={user._id}
                                >
                                    {user.name} - {user.email}
                                </option>

                            ))}

                        </select>

                        {task.project && teamMembers.length === 0 && (
                            <p className="text-red-500 text-sm mt-1">
                                No team members found for this project.
                            </p>
                        )}

                    </div>

                    {/* DUE DATE */}
                    <div>

                        <label className="block mb-1 font-medium">
                            Due Date
                        </label>

                        <input
                            type="date"
                            name="dueDate"
                            value={task.dueDate}
                            onChange={handleChange}
                            min={new Date().toISOString().split("T")[0]}
                            className="w-full border border-slate-300 p-2 rounded"
                            required
                        />

                    </div>

                    {/* SUBMIT */}
                    <button
                        type="submit"
                        disabled={
                            loading ||
                            projects.length === 0 ||
                            teamMembers.length === 0
                        }
                        className="w-full bg-teal-700 text-white py-2 rounded hover:bg-teal-800 disabled:bg-slate-400"
                    >
                        {loading ? "Adding Task..." : "Add Task"}
                    </button>

                </form>

            </div>

        </div>
    );
}

export default AddTask;
