
import { Link, Outlet } from "react-router-dom";

function Admin() {
    return (
        <div>
            <nav>
                <Link to={"/admin/dashboard"}>Admin Page </Link>
                <Link to={"/admin/userdetails"}> User Details </Link>
                <Link to={"/admin/settings"}> Settings </Link>

                <Link to={"/admin/addtask"}> Add Task </Link>
                <Link to={"/admin/viewtasks"}> View Tasks </Link>

                <Link to={"/admin/addproject"}> Add Project </Link>
                <Link to={"/admin/viewprojects"}> View Projects </Link>

                <Link to={"/admin/addteam"}> Add Team </Link>
                <Link to={"/admin/viewteams"}> View Teams </Link>
            </nav>

            <Outlet />
        </div>
    );
}

export default Admin;
