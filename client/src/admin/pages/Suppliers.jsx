import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Suppliers() {
    const [suppliers, setSuppliers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({
        supplier_name: "",
        contact_person: "",
        phone: "",
        email: "",
        address: ""
    });

    useEffect(() => {
        loadSuppliers();
    }, []);

    async function loadSuppliers() {
        try {
            const response = await api.get("/suppliers");
            setSuppliers(response.data.suppliers || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            await api.post("/suppliers", form);
            setForm({
                supplier_name: "",
                contact_person: "",
                phone: "",
                email: "",
                address: ""
            });
            await loadSuppliers();
            alert("Supplier saved successfully.");
        } catch (error) {
            alert(error.response?.data?.message || "Failed to save supplier.");
        }
    }

    async function handleDelete(id) {
        if (!window.confirm("Delete this supplier?")) return;

        try {
            await api.delete(`/suppliers/${id}`);
            await loadSuppliers();
            alert("Supplier deleted successfully.");
        } catch (error) {
            alert(error.response?.data?.message || "Failed to delete supplier.");
        }
    }

    return (
        <div className="container-fluid py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold">Suppliers</h2>
                    <p className="text-muted">Manage supplier records that will appear in the medicine form.</p>
                </div>
            </div>

            <div className="row g-4">
                <div className="col-lg-4">
                    <div className="card shadow border-0">
                        <div className="card-header bg-primary text-white">
                            <h5 className="mb-0">Add Supplier</h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit} className="d-grid gap-3">
                                <div>
                                    <label className="form-label">Supplier Name</label>
                                    <input
                                        className="form-control"
                                        value={form.supplier_name}
                                        onChange={(e) => setForm({ ...form, supplier_name: e.target.value })}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="form-label">Contact Person</label>
                                    <input
                                        className="form-control"
                                        value={form.contact_person}
                                        onChange={(e) => setForm({ ...form, contact_person: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="form-label">Phone</label>
                                    <input
                                        className="form-control"
                                        value={form.phone}
                                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        value={form.email}
                                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="form-label">Address</label>
                                    <textarea
                                        className="form-control"
                                        rows="3"
                                        value={form.address}
                                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                                    />
                                </div>
                                <button className="btn btn-success" type="submit">Save Supplier</button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="col-lg-8">
                    <div className="card shadow border-0">
                        <div className="card-header bg-secondary text-white">
                            <h5 className="mb-0">Saved Suppliers</h5>
                        </div>
                        <div className="card-body">
                            {loading ? (
                                <div className="text-muted">Loading suppliers...</div>
                            ) : suppliers.length === 0 ? (
                                <div className="text-muted">No suppliers yet.</div>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle">
                                        <thead>
                                            <tr>
                                                <th>Name</th>
                                                <th>Contact</th>
                                                <th>Phone</th>
                                                <th>Email</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {suppliers.map((supplier) => (
                                                <tr key={supplier.id}>
                                                    <td>
                                                        <div className="fw-bold">{supplier.supplier_name}</div>
                                                        <div className="small text-muted">{supplier.address}</div>
                                                    </td>
                                                    <td>{supplier.contact_person || "-"}</td>
                                                    <td>{supplier.phone || "-"}</td>
                                                    <td>{supplier.email || "-"}</td>
                                                    <td>
                                                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(supplier.id)}>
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