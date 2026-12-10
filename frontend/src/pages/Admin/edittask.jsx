
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditTask = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [project, setProject] = useState("");
    const [dueDate, setDueDate] = useState("");

    const [projects, setProjects] = useState([]);

    // GET PROJECTS
    const getProjects = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5001/api/projects/getall",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setProjects(response.data.projects || []);

        } catch (error) {
            console.log(error);
        }
    };

    // GET TASK DETAILS
    const getTask = async () => {
        try {
            const response = await axios.get(
                `http://localhost:5001/api/tasks/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const task = response.data.task;

            setTitle(task.title);
            setDescription(task.description);
            setProject(task.project?._id || task.project);

            setDueDate(
                task.dueDate
                    ? new Date(task.dueDate).toISOString().split("T")[0]
                    : ""
            );

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getProjects();
        getTask();
    }, [id]);

    // UPDATE TASK
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.put(
                `http://localhost:5001/api/tasks/update/${id}`,
                {
                    title,
                    description,
                    project,
                    dueDate
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);
            navigate("/admin/viewtasks");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to update task"
            );
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">

                <h2 className="text-2xl font-semibold text-teal-700 mb-6">
                    Edit Task
                </h2>

                <form onSubmit={handleSubmit}>

                    <label className="block mb-2 font-medium">
                        Task Title
                    </label>

                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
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
                        Select Project
                    </label>

                    <select
                        value={project}
                        onChange={(e) => setProject(e.target.value)}
                        className="w-full border p-2 rounded mb-4"
                        required
                    >
                        <option value="">Select Project</option>

                        {projects.map((item) => (
                            <option key={item._id} value={item._id}>
                                {item.projectName}
                            </option>
                        ))}

                    </select>

                    <label className="block mb-2 font-medium">
                        Due Date
                    </label>

                    <input
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        className="w-full border p-2 rounded mb-5"
                        required
                    />

                    <div className="flex gap-3">

                        <button
                            type="submit"
                            className="bg-teal-700 text-white px-5 py-2 rounded"
                        >
                            Update Task
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/admin/viewtasks")}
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

export default EditTask;
