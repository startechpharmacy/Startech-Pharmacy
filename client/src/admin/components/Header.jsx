import { FaBars, FaTimes } from "react-icons/fa";

export default function Header({ collapsed, onToggle }) {
    return (
        <div className="bg-white shadow h-20 flex justify-between items-center px-4 md:px-8">
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    className="p-2 rounded-md text-gray-700 hover:bg-gray-100"
                    onClick={onToggle}
                >
                    {collapsed ? <FaBars size={18} /> : <FaTimes size={18} />}
                </button>
                <div>
                    <h2 className="text-3xl font-bold">Dashboard</h2>
                </div>
            </div>

            <div className="font-semibold">Welcome Admin</div>
        </div>
    );
}
