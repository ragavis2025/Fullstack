
import { Link, Outlet } from "react-router-dom";

function User() {
    return (
        <div>
            <nav className="flex gap-6 bg-emerald-700 p-4">
                <Link to="/user/dashboard" className="text-white">
                    Dashboard
                </Link>

                <Link to="/user/mytasks" className="text-white">
                    My Tasks
                </Link>
            </nav>

            <Outlet />
        </div>
    );
}

export default User;
