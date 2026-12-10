
import React, { useEffect, useState } from "react";
import API from "../../components/api";
import { useNavigate } from "react-router-dom";

const ViewProject = () => {

    const [projects, setProjects] = useState([]);
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    // GET PROJECTS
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
        }
    };

    useEffect(() => {
        getProjects();
    }, []);

    // DELETE PROJECT
    const deleteProject = async (id) => {

        if (!window.confirm("Are you sure you want to delete this project?")) {
            return;
        }

        try {
            const response = await API.delete(
                `/api/projects/delete/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            getProjects();

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to delete project"
            );
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-6xl mx-auto bg-white p-6 rounded-lg shadow">

                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-2xl font-semibold text-teal-700">
                        View Projects
                    </h2>

                    <button
                        onClick={() => navigate("/admin/addproject")}
                        className="bg-teal-700 text-white px-4 py-2 rounded"
                    >
                        Add Project
                    </button>

                </div>

                {projects.length === 0 ? (

                    <p className="text-slate-500">
                        No projects found.
                    </p>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full border-collapse border border-slate-300">

                            <thead className="bg-slate-200">
                                <tr>
                                    <th className="border p-3">
                                        Project Name
                                    </th>

                                    <th className="border p-3">
                                        Description
                                    </th>

                                    <th className="border p-3">
                                        Team
                                    </th>

                                    <th className="border p-3">
                                        Team Leader
                                    </th>

                                    <th className="border p-3">
                                        Members
                                    </th>

                                    <th className="border p-3">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody>

                                {projects.map((project) => (

                                    <tr key={project._id}>

                                        <td className="border p-3">
                                            {project.projectName}
                                        </td>

                                        <td className="border p-3">
                                            {project.description}
                                        </td>

                                        <td className="border p-3">
                                            {project.team?.teamName || "N/A"}
                                        </td>

                                        <td className="border p-3">
                                            {project.team?.teamLeader?.name || "N/A"}
                                        </td>

                                        <td className="border p-3">
                                            {project.team?.members?.length > 0 ? (

                                                project.team.members.map((member) => (
                                                    <div key={member._id}>
                                                        {member.name}
                                                    </div>
                                                ))

                                            ) : (
                                                "No members"
                                            )}
                                        </td>

                                        <td className="border p-3">

                                            <div className="flex gap-2">

                                                <button
                                                    onClick={() =>
                                                        navigate(`/admin/editproject/${project._id}`)
                                                    }
                                                    className="bg-blue-600 text-white px-3 py-1 rounded"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        deleteProject(project._id)
                                                    }
                                                    className="bg-red-600 text-white px-3 py-1 rounded"
                                                >
                                                    Delete
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    );
};

export default ViewProject;
