import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { FaTachometerAlt } from "react-icons/fa";
import {
    FaPills,
    FaBoxes,
    FaTruck,
    FaUsers,
    FaCashRegister,
    FaChartBar,
    FaFileExcel,
    FaUserShield
} from "react-icons/fa";

export default function Sidebar({ collapsed }) {
    const { user } = useAuth();

    return (
        <div className={`${collapsed ? "w-20" : "w-64"} bg-blue-800 text-white min-h-screen transition-all duration-300 overflow-hidden`}>
            <div className={`p-6 text-2xl font-bold border-b border-green-700 ${collapsed ? "text-center" : ""}`}>
                <span>{collapsed ? "ST" : "StarTech Pharmacy"}</span>
            </div>

            <div className="flex flex-col">
                <Link
                    to="/admin"
                    className="flex items-center gap-3 p-4 text-white hover:bg-green-700 rounded-lg"
                >
                    <FaTachometerAlt />
                    <span className={`${collapsed ? "hidden" : "inline"}`}>Dashboard</span>
                </Link>
                <Link
                    to="/admin/medicines"
                    className="flex items-center gap-3 p-4 text-white hover:bg-green-700 rounded-lg transition duration-200"
                >
                    <FaPills size={20} />
                    <span className={`${collapsed ? "hidden" : "inline"}`}>Medicines</span>
                </Link>
                <Link
                    to="/admin/inventory"
                    className="flex items-center gap-3 p-4 text-white hover:bg-green-700 rounded-lg transition duration-200"
                >
                    <FaBoxes size={20} />
                    <span className={`${collapsed ? "hidden" : "inline"}`}>Inventory</span>
                </Link>
                <Link
                    to="/admin/upload"
                    className="flex items-center gap-3 p-4 text-white hover:bg-green-700 rounded-lg transition duration-200"
                >
                    <FaFileExcel size={20} />
                    <span className={`${collapsed ? "hidden" : "inline"}`}>Upload Excel</span>
                </Link>
                <Link
                    to="/admin/sales"
                    className="flex items-center gap-3 p-4 text-white hover:bg-green-700 rounded-lg transition duration-200"
                >
                    <FaCashRegister size={20} />
                    <span className={`${collapsed ? "hidden" : "inline"}`}>Sales</span>
                </Link>
                <Link
                    to="/admin/reports"
                    className="flex items-center gap-3 p-4 text-white hover:bg-green-700 rounded-lg transition duration-200"
                >
                    <FaChartBar size={20} />
                    <span className={`${collapsed ? "hidden" : "inline"}`}>Reports</span>
                </Link>
                <Link
                    to="/admin/suppliers"
                    className="flex items-center gap-3 p-4 text-white hover:bg-green-700 rounded-lg transition duration-200"
                >
                    <FaTruck size={20} />
                    <span className={`${collapsed ? "hidden" : "inline"}`}>Suppliers</span>
                </Link>
                <Link
                    to="/admin/expenses"
                    className="flex items-center gap-3 p-4 text-white hover:bg-blue-700 rounded-lg transition duration-200"
                >
                    <span>💰</span>
                    <span className={`${collapsed ? "hidden" : "inline"}`}>Expenses</span>
                </Link>
                <Link
                    to="/admin/users"
                    className="flex items-center gap-3 p-4 text-white hover:bg-green-700 rounded-lg transition duration-200"
                >
                    <FaUserShield size={20} />
                    <span className={`${collapsed ? "hidden" : "inline"}`}>Users</span>
                </Link>
                  
                   <Link
                    to="/admin/doctordashboard"
                    className="flex items-center gap-3 p-4 text-white hover:bg-blue-700 rounded-lg transition duration-200"
                >
                    <span>💰</span>
                    <span className={`${collapsed ? "hidden" : "inline"}`}>Doctor Dashboard</span>

                </Link>      {user?.database !== "demo" && (
                    <Link
                        to="/admin/customers"
                        className="flex items-center gap-3 p-4 text-white hover:bg-green-700 rounded-lg transition duration-200"
                    >
                        <FaUsers size={20} />
                        <span className={`${collapsed ? "hidden" : "inline"}`}>ADMIN Management</span>
                    </Link>
                )}
            </div>
        </div>
    );
}
