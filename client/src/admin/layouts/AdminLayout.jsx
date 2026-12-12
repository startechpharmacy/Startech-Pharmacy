import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function AdminLayout({ children }) {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <div className="flex">
            <Sidebar collapsed={collapsed} />

            <div className="flex-1 bg-gray-100 min-h-screen">
                <Header collapsed={collapsed} onToggle={() => setCollapsed((prev) => !prev)} />
                {children}
            </div>
        </div>
    );
}
