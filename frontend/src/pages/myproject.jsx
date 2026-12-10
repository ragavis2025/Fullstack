
import React, { useEffect, useState } from "react";
import API from "../components/api";

function MyProject() {

    const [projects, setProjects] = useState([]);

    const getMyProjects = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await API.get("/api/projects/myprojects", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setProjects(res.data.projects || []);

        } catch (error) {
            alert(error.response?.data?.message || "Failed to fetch projects");
        }
    };

    useEffect(() => {
        getMyProjects();
    }, []);

    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-6xl mx-auto bg-white p-6 rounded-lg shadow">

                <h2 className="text-2xl font-semibold text-teal-700 mb-6">
                    My Projects
                </h2>

                <div className="overflow-x-auto">

                    <table className="w-full border-collapse border">

                        <thead>
                            <tr className="bg-slate-200">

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
                                    Team Members
                                </th>

                            </tr>
                        </thead>

                        <tbody>

                            {projects.length === 0 ? (

                                <tr>
                                    <td colSpan="5" className="text-center p-4">
                                        No projects assigned to you
                                    </td>
                                </tr>

                            ) : (

                                projects.map((project) => (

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

                                            {project.team?.members?.length > 0
                                                ? project.team.members
                                                    .map((member) => member.name)
                                                    .join(", ")
                                                : "N/A"}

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

export default MyProject;
