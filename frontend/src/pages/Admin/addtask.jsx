
import React, { useEffect, useState } from "react";
import API from "../../components/api";

function AddTask() {

    const [users, setUsers] = useState([]);

    const [task, setTask] = useState({
        title: "",
        description: "",
        project: "",
        assignedTo: "",
        dueDate: ""
    });

    useEffect(() => {
        const getUsers = async () => {
            try {
                const token = localStorage.getItem("token");

                const res = await API.get("/api/users/getusers", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const userList = Array.isArray(res.data)
                    ? res.data
                    : res.data.users || res.data.data || [];

                setUsers(userList.filter(user => user.role !== "admin"));

            } catch (error) {
                alert(error.response?.data?.message || "Failed to fetch users");
            }
        };

        getUsers();
    }, []);

    const handleChange = (e) => {
        setTask({
            ...task,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const res = await API.post("/api/tasks/add", task, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert(res.data.message);

            setTask({
                title: "",
                description: "",
                project: "",
                assignedTo: "",
                dueDate: ""
            });

        } catch (error) {
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow">

                <h2 className="text-2xl font-semibold text-teal-700 mb-6">
                    Add Task
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block mb-1">Task Title</label>
                        <input
                            type="text"
                            name="title"
                            value={task.title}
                            onChange={handleChange}
                            className="w-full border p-2 rounded"
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-1">Description</label>
                        <textarea
                            name="description"
                            value={task.description}
                            onChange={handleChange}
                            className="w-full border p-2 rounded"
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-1">Project</label>
                        <input
                            type="text"
                            name="project"
                            value={task.project}
                            onChange={handleChange}
                            className="w-full border p-2 rounded"
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-1">Assign To</label>

                        <select
                            name="assignedTo"
                            value={task.assignedTo}
                            onChange={handleChange}
                            className="w-full border p-2 rounded"
                            required
                        >
                            <option value="">Select User</option>

                            {users.map((user) => (
                                <option key={user._id} value={user._id}>
                                    {user.name} - {user.email}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block mb-1">Due Date</label>
                        <input
                            type="date"
                            name="dueDate"
                            value={task.dueDate}
                            onChange={handleChange}
                            className="w-full border p-2 rounded"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-teal-700 text-white py-2 rounded hover:bg-teal-800"
                    >
                        Add Task
                    </button>

                </form>

            </div>
        </div>
    );
}

export default AddTask;
