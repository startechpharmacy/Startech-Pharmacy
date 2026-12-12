import { useEffect, useMemo, useState } from "react";
import api from "../../services/api";

const PAGE_OPTIONS = [
    { value: "dashboard", label: "Dashboard" },
    { value: "medicines", label: "Medicines" },
    { value: "inventory", label: "Inventory" },
    { value: "suppliers", label: "Suppliers" },
    { value: "customers", label: "Customers" },
    { value: "sales", label: "Sales" },
    { value: "reports", label: "Reports" },
    { value: "users", label: "Users" }
];

export default function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({
        full_name: "",
        email: "",
        phone: "",
        password: "",
        role: "CASHIER"
    });
    const [permissions, setPermissions] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadUsers();
    }, []);

    async function loadUsers() {
        try {
            const response = await api.get("/auth/users");
            setUsers(response.data.users || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    async function handleDeleteUser(id) {
        if (!window.confirm("Delete this user?")) return;
        try {
            await api.delete(`/auth/users/${id}`);
            if (selectedUser?.id === id) {
                setSelectedUser(null);
                setPermissions([]);
            }
            await loadUsers();
            alert("User removed successfully.");
        } catch (error) {
            alert(error.response?.data?.message || "Failed to delete user.");
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const payload = { ...form };
            await api.post("/auth/register", payload);
            setForm({ full_name: "", email: "", phone: "", password: "", role: "CASHIER" });
            setPermissions([]);
            await loadUsers();
            alert("User registered successfully.");
        } catch (error) {
            alert(error.response?.data?.message || "Failed to register user.");
        }
    }

    async function loadPermissions(user) {
        setSelectedUser(user);
        try {
            const response = await api.get(`/user-permissions/${user.id}`);
            setPermissions(response.data.permissions?.pages || []);
        } catch (error) {
            console.error(error);
            setPermissions([]);
        }
    }

    async function savePermissions() {
        if (!selectedUser) return;
        try {
            await api.post("/user-permissions", { userId: selectedUser.id, pages: permissions });
            setSelectedUser(null);
            setPermissions([]);
            alert("Permissions saved successfully.");
        } catch (error) {
            alert(error.response?.data?.message || "Failed to save permissions.");
        }
    }

    function togglePermission(page) {
        setPermissions((prev) => prev.includes(page) ? prev.filter((item) => item !== page) : [...prev, page]);
    }

    const filteredUsers = useMemo(() => {
        const term = search.toLowerCase();
        return users.filter((user) => [user.full_name, user.email, user.role].filter(Boolean).join(" ").toLowerCase().includes(term));
    }, [users, search]);

    return (
        <div className="container-fluid py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold">User Management</h2>
                    <p className="text-muted">Create staff accounts, assign their position, and activate only the pages they should access.</p>
                </div>
            </div>

            <div className="row g-4">
                <div className="col-lg-5">
                    <div className="card shadow border-0">
                        <div className="card-header bg-primary text-white">
                            <h5 className="mb-0">Register New User</h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit} className="d-grid gap-3">
                                <input className="form-control" placeholder="Full Name" value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} required />
                                <input className="form-control" type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                                <input className="form-control" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                                <input className="form-control" type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                                <select className="form-select" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                                    <option value="OWNER">Owner</option>
                                    <option value="ADMIN">Admin</option>
                                    <option value="PHARMACIST">Pharmacist</option>
                                    <option value="CASHIER">Cashier</option>
                                </select>
                                <button className="btn btn-success" type="submit">Register User</button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="col-lg-7">
                    <div className="card shadow border-0 mb-4">
                        <div className="card-header bg-secondary text-white">
                            <h5 className="mb-0">Page Access</h5>
                        </div>
                        <div className="card-body">
                            <div className="mb-3">
                                <label className="form-label">Select User</label>
                                <select className="form-select" value={selectedUser?.id || ""} onChange={(e) => {
                                    const user = users.find((item) => String(item.id) === e.target.value);
                                    if (user) loadPermissions(user);
                                    else {
                                        setSelectedUser(null);
                                        setPermissions([]);
                                    }
                                }}>
                                    <option value="">Choose a user</option>
                                    {users.map((user) => (
                                        <option key={user.id} value={user.id}>{user.full_name} ({user.role})</option>
                                    ))}
                                </select>
                            </div>
                            {selectedUser ? (
                                <>
                                    <div className="row g-2">
                                        {PAGE_OPTIONS.map((page) => (
                                            <div className="col-md-6" key={page.value}>
                                                <div className={`border rounded p-3 ${permissions.includes(page.value) ? "border-success bg-success bg-opacity-10" : "border-light"}`}>
                                                    <div className="form-check">
                                                        <input className="form-check-input" type="checkbox" checked={permissions.includes(page.value)} onChange={() => togglePermission(page.value)} />
                                                        <label className="form-check-label fw-semibold">{page.label}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="btn btn-primary mt-3" onClick={savePermissions}>Save Access</button>
                                </>
                            ) : (
                                <div className="text-muted">Choose a user to assign page access.</div>
                            )}
                        </div>
                    </div>

                    <div className="card shadow border-0">
                        <div className="card-header bg-light">
                            <h5 className="mb-0">Registered Users</h5>
                        </div>
                        <div className="card-body">
                            <input className="form-control mb-3" placeholder="Search users" value={search} onChange={(e) => setSearch(e.target.value)} />
                            {loading ? <div className="text-muted">Loading users...</div> : filteredUsers.length === 0 ? <div className="text-muted">No users found.</div> : (
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle">
                                        <thead>
                                            <tr>
                                                <th>Name</th>
                                                <th>Email</th>
                                                <th>Position</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredUsers.map((user) => (
                                                <tr key={user.id}>
                                                    <td>{user.full_name}</td>
                                                    <td>{user.email}</td>
                                                    <td>{user.role}</td>
                                                    <td>
                                                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteUser(user.id)}>
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}