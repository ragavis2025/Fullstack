
import React, { useEffect, useState } from "react";
import API from "../../components/api";

function ViewTasks() {

    const [tasks, setTasks] = useState([]);
    const [projects, setProjects] = useState([]);
    const [editTask, setEditTask] = useState(null);

    // GET ALL TASKS
    const getTasks = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await API.get("/api/tasks/getall", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            console.log("Tasks response:", res.data);

            const taskData = Array.isArray(res.data)
                ? res.data
                : res.data.tasks || res.data.data || [];

            setTasks(taskData);

        } catch (error) {
            console.log("Error fetching tasks:", error.response?.data || error.message);
            alert(error.response?.data?.message || "Failed to fetch tasks");
        }
    };


    // GET ALL PROJECTS
    const getProjects = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await API.get("/api/projects/getall", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setProjects(res.data.projects || res.data.data || []);

        } catch (error) {
            console.log("Error fetching projects:", error.response?.data || error.message);
        }
    };


    useEffect(() => {
        getTasks();
        getProjects();
    }, []);


    // HANDLE INPUT CHANGE
    const handleChange = (e) => {
        setEditTask({
            ...editTask,
            [e.target.name]: e.target.value
        });
    };


    // SELECT TASK FOR EDIT
    const handleEdit = (task) => {
        setEditTask({
            ...task,
            project: task.project?._id || "",
            assignedTo: task.assignedTo?._id || "",
            dueDate: task.dueDate?.slice(0, 10) || ""
        });
    };


    // UPDATE TASK
    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const updateData = {
                title: editTask.title,
                description: editTask.description,
                assignedTo: editTask.assignedTo,
                dueDate: editTask.dueDate
            };

            // Include project only if selected
            if (editTask.project) {
                updateData.project = editTask.project;
            }

            const res = await API.put(
                `/api/tasks/update/${editTask._id}`,
                updateData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(res.data.message || "Task updated successfully");

            setEditTask(null);
            getTasks();

        } catch (error) {
            console.log("Update error:", error.response?.data || error.message);
            alert(error.response?.data?.message || "Failed to update task");
        }
    };


    // DELETE TASK
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const token = localStorage.getItem("token");

            const res = await API.delete(
                `/api/tasks/delete/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(res.data.message || "Task deleted successfully");

            getTasks();

        } catch (error) {
            console.log("Delete error:", error.response?.data || error.message);
            alert(error.response?.data?.message || "Failed to delete task");
        }
    };


    return (

        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-6xl mx-auto bg-white p-6 rounded-lg shadow">

                <h2 className="text-2xl font-semibold text-teal-700 mb-6">
                    All Tasks
                </h2>


                {/* EDIT TASK FORM */}
                {editTask && (

                    <form
                        onSubmit={handleUpdate}
                        className="mb-8 p-4 border rounded space-y-3"
                    >

                        <h3 className="text-xl font-semibold">
                            Edit Task
                        </h3>

                        <input
                            type="text"
                            name="title"
                            value={editTask.title}
                            onChange={handleChange}
                            placeholder="Task Title"
                            className="w-full border p-2 rounded"
                            required
                        />

                        <textarea
                            name="description"
                            value={editTask.description}
                            onChange={handleChange}
                            placeholder="Description"
                            className="w-full border p-2 rounded"
                            required
                        />

                        <label className="block font-medium">
                            Select Project (Optional)
                        </label>

                        <select
                            name="project"
                            value={editTask.project}
                            onChange={handleChange}
                            className="w-full border p-2 rounded"
                        >

                            <option value="">No Project</option>

                            {projects.map((project) => (

                                <option
                                    key={project._id}
                                    value={project._id}
                                >
                                    {project.projectName}
                                </option>

                            ))}

                        </select>


                        <label className="block font-medium">
                            Due Date
                        </label>

                        <input
                            type="date"
                            name="dueDate"
                            value={editTask.dueDate}
                            onChange={handleChange}
                            className="w-full border p-2 rounded"
                            required
                        />


                        <div className="flex gap-3">

                            <button
                                type="submit"
                                className="bg-teal-700 text-white px-4 py-2 rounded"
                            >
                                Update Task
                            </button>

                            <button
                                type="button"
                                onClick={() => setEditTask(null)}
                                className="bg-slate-500 text-white px-4 py-2 rounded"
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                )}


                {/* TASK TABLE */}
                <div className="overflow-x-auto">

                    <table className="w-full border-collapse border">

                        <thead>

                            <tr className="bg-slate-200">

                                <th className="border p-3">Title</th>
                                <th className="border p-3">Description</th>
                                <th className="border p-3">Project</th>
                                <th className="border p-3">Team</th>
                                <th className="border p-3">Assigned To</th>
                                <th className="border p-3">Email</th>
                                <th className="border p-3">Due Date</th>
                                <th className="border p-3">Status</th>
                                <th className="border p-3">Actions</th>

                            </tr>

                        </thead>


                        <tbody>

                            {tasks.length === 0 ? (

                                <tr>
                                    <td colSpan="9" className="text-center p-4">
                                        No tasks found
                                    </td>
                                </tr>

                            ) : (

                                tasks.map((task) => (

                                    <tr key={task._id}>

                                        <td className="border p-3">
                                            {task.title}
                                        </td>

                                        <td className="border p-3">
                                            {task.description}
                                        </td>

                                        <td className="border p-3">
                                            {task.project?.projectName || "N/A"}
                                        </td>

                                        <td className="border p-3">
                                            {task.team?.teamName || "N/A"}
                                        </td>

                                        <td className="border p-3">
                                            {task.assignedTo?.name || "N/A"}
                                        </td>

                                        <td className="border p-3">
                                            {task.assignedTo?.email || "N/A"}
                                        </td>

                                        <td className="border p-3">
                                            {task.dueDate?.slice(0, 10)}
                                        </td>

                                        <td className="border p-3">
                                            {task.status}
                                        </td>

                                        <td className="border p-3">

                                            <div className="flex gap-2">

                                                <button
                                                    onClick={() => handleEdit(task)}
                                                    className="bg-blue-600 text-white px-3 py-1 rounded"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleDelete(task._id)}
                                                    className="bg-red-600 text-white px-3 py-1 rounded"
                                                >
                                                    Delete
                                                </button>

                                            </div>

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

export default ViewTasks;
