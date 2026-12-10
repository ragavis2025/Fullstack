
import React, { useEffect, useState } from "react";
import API from "../components/api";

function MyTasks() {

    const [tasks, setTasks] = useState([]);

    const getMyTasks = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await API.get("/api/tasks/mytasks", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setTasks(res.data.tasks || []);

        } catch (error) {
            alert(error.response?.data?.message || "Failed to fetch tasks");
        }
    };

    useEffect(() => {
        getMyTasks();
    }, []);

    const handleStatusChange = async (id, status) => {
        try {
            const token = localStorage.getItem("token");

            const res = await API.put(
                `/api/tasks/status/${id}`,
                { status },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(res.data.message);
            getMyTasks();

        } catch (error) {
            alert(error.response?.data?.message || "Failed to update status");
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-6xl mx-auto bg-white p-6 rounded-lg shadow">

                <h2 className="text-2xl font-semibold text-teal-700 mb-6">
                    My Tasks
                </h2>

                <div className="overflow-x-auto">

                    <table className="w-full border-collapse border">

                        <thead>
                            <tr className="bg-slate-200">

                                <th className="border p-3">Title</th>

                                <th className="border p-3">Description</th>

                                <th className="border p-3">Project</th>

                                <th className="border p-3">Assigned To</th>

                                <th className="border p-3">Email</th>

                                <th className="border p-3">Due Date</th>

                                <th className="border p-3">Status</th>

                            </tr>
                        </thead>

                        <tbody>

                            {tasks.length === 0 ? (

                                <tr>
                                    <td colSpan="7" className="text-center p-4">
                                        No tasks assigned to you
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
                                            {task.assignedTo?.name || "N/A"}
                                        </td>

                                        <td className="border p-3">
                                            {task.assignedTo?.email || "N/A"}
                                        </td>

                                        <td className="border p-3">
                                            {task.dueDate
                                                ? task.dueDate.slice(0, 10)
                                                : "N/A"}
                                        </td>

                                        <td className="border p-3">

                                            <select
                                                value={task.status}
                                                onChange={(e) =>
                                                    handleStatusChange(
                                                        task._id,
                                                        e.target.value
                                                    )
                                                }
                                                className="border p-2 rounded"
                                            >

                                                <option value="Pending">
                                                    Pending
                                                </option>

                                                <option value="In Progress">
                                                    In Progress
                                                </option>

                                                <option value="Completed">
                                                    Completed
                                                </option>

                                            </select>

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

export default MyTasks;
