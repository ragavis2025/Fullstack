
import React, { useEffect, useState } from "react";
import API from "../../components/api";

function AddProject() {

    const [project, setProject] = useState({
        projectName: "",
        description: "",
        team: ""
    });

    const [teams, setTeams] = useState([]);

    const token = localStorage.getItem("token");

    // GET ALL TEAMS
    const getTeams = async () => {
        try {
            const response = await API.get("/api/teams/getall", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setTeams(response.data.teams || []);

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    useEffect(() => {
        getTeams();
    }, []);

    // HANDLE INPUT CHANGE
    const handleChange = (e) => {
        setProject({
            ...project,
            [e.target.name]: e.target.value
        });
    };

    // ADD PROJECT
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post(
                "/api/projects/add",
                project,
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
                team: ""
            });

        } catch (error) {
            console.log(error.response?.data || error.message);

            alert(
                error.response?.data?.message ||
                "Project creation failed"
            );
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-xl mx-auto mt-10 bg-white p-6 rounded-lg shadow">

                <h2 className="text-2xl font-bold text-teal-700 mb-6">
                    Add Project
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block mb-1">
                            Project Name
                        </label>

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
                        <label className="block mb-1">
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={project.description}
                            onChange={handleChange}
                            className="w-full border p-2 rounded"
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-1">
                            Select Team
                        </label>

                        <select
                            name="team"
                            value={project.team}
                            onChange={handleChange}
                            className="w-full border p-2 rounded"
                            required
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
                                No teams available. Please create a team first.
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={teams.length === 0}
                        className="w-full bg-teal-700 text-white py-2 rounded disabled:bg-slate-400"
                    >
                        Create Project
                    </button>

                </form>

            </div>

        </div>
    );
}

export default AddProject;
