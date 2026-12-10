
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from './pages/login';
import Project from './pages/project';
import Tasks from './pages/tasks';
import Team from "./pages/team";
import Clients from "./pages/clients";
import Dashboard from "./pages/dashboard";
import Calender from "./pages/calender";
import Settings from "./pages/settings";
import Register from "./pages/register";

import AdminDashboard from "./pages/Admin/dashboard";
import Admin from "./pages/Admin/adminlayout";
import Userdetails from "./pages/Admin/userdetails";
import AdminSettings from "./pages/Admin/settings";
import AddTask from "./pages/Admin/addtask";
import ViewTasks from "./pages/Admin/viewtasks";
import AddProject from "./pages/Admin/addproject";

import MyTasks from "./pages/mytasks";
import User from "./pages/userlayout";

// New imports
import ViewProject from "./pages/Admin/viewproject";
import AddTeam from "./pages/Admin/addteam";
import ViewTeam from "./pages/Admin/viewteam";
import EditProject from "./pages/Admin/editproject";
import EditTeam from "./pages/Admin/editteam";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/project" element={<Project />} />
                <Route path="/tasks" element={<Tasks />} />
                <Route path="/team" element={<Team />} />
                <Route path="/clients" element={<Clients />} />
                <Route path="/calender" element={<Calender />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/register" element={<Register />} />

                <Route path="/user" element={<User />}>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="mytasks" element={<MyTasks />} />
                </Route>

                <Route path="/admin" element={<Admin />}>
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="userdetails" element={<Userdetails />} />
                    <Route path="settings" element={<AdminSettings />} />

                    <Route path="addtask" element={<AddTask />} />
                    <Route path="viewtasks" element={<ViewTasks />} />

                    <Route path="addproject" element={<AddProject />} />
                    <Route path="viewprojects" element={<ViewProject />} />
                    <Route path="editproject/:id" element={<EditProject />} />

                    <Route path="addteam" element={<AddTeam />} />
                    <Route path="viewteams" element={<ViewTeam />} />
                    <Route path="editteam/:id" element={<EditTeam />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
