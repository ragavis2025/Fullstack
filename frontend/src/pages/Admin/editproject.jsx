
import React, { useEffect, useState } from "react";
import API from "../../components/api";
import { useNavigate, useParams } from "react-router-dom";

const EditProject = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const [projectName, setProjectName] = useState("");
    const [description, setDescription] = useState("");
    const [team, setTeam] = useState("");

    const [teams, setTeams] = useState([]);

    // GET TEAMS
    const getTeams = async () => {
        try {
            const response = await API.get(
                "/api/teams/getall",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setTeams(response.data.teams || []);

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    // GET PROJECT
    const getProject = async () => {
        try {
            const response = await API.get(
                `/api/projects/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const project = response.data.project;

            setProjectName(project.projectName);
            setDescription(project.description);
            setTeam(project.team?._id || project.team);

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
    };

    useEffect(() => {
        getTeams();
        getProject();
    }, [id]);

    // UPDATE PROJECT
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await API.put(
                `/api/projects/update/${id}`,
                {
                    projectName,
                    description,
                    team
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            navigate("/admin/viewprojects");

        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Unable to update project"
            );
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 p-6">

            <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">

                <h2 className="text-2xl font-semibold text-teal-700 mb-6">
                    Edit Project
                </h2>

                <form onSubmit={handleSubmit}>

                    <label className="block mb-2 font-medium">
                        Project Name
                    </label>

                    <input
                        type="text"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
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
                        Select Team
                    </label>

                    <select
                        value={team}
                        onChange={(e) => setTeam(e.target.value)}
                        className="w-full border p-2 rounded mb-5"
                        required
                    >
                        <option value="">
                            Select Team
                        </option>

                        {teams.map((item) => (
                            <option key={item._id} value={item._id}>
                                {item.teamName}
                            </option>
                        ))}

                    </select>

                    <div className="flex gap-3">

                        <button
                            type="submit"
                            className="bg-teal-700 text-white px-5 py-2 rounded"
                        >
                            Update Project
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/admin/viewprojects")}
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

export default EditProject;
