import { useEffect, useMemo, useState } from "react";
import api from "../../services/api";
import { deleteMedicine } from "../services/medicineService";

export default function Reports() {
    const [summary, setSummary] = useState(null);
    const [inventory, setInventory] = useState([]);
    const [sales, setSales] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadReports();
    }, []);

    async function loadReports() {
        try {
            const [dashboardRes, inventoryRes] = await Promise.all([
                api.get("/dashboard"),
                api.get("/medicines")
            ]);

            // server returns dashboard fields directly
            setSummary(dashboardRes.data || null);
            setInventory(inventoryRes.data?.medicines || []);

            const history = [];
            try {
                const saved = localStorage.getItem("pharmacy_sales_history");
                if (saved) {
                    const parsed = JSON.parse(saved);
                    if (Array.isArray(parsed)) {
                        history.push(...parsed);
                    }
                }
            } catch (err) {
                console.error(err);
            }

            setSales(history);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    const lowStockItems = useMemo(() => {
        return inventory.filter((item) => Number(item.stock_quantity) <= Number(item.reorder_level || 0));
    }, [inventory]);

    const expiredItems = useMemo(() => {
        return inventory.filter((item) => {
            if (!item.expiry_date) return false;
            return new Date(item.expiry_date) < new Date();
        });
    }, [inventory]);

    const totalRevenue = useMemo(() => {
        return sales.reduce((sum, sale) => sum + Number(sale.total || 0), 0);
    }, [sales]);

    async function handleDeleteExpiredMedicine(id) {
        if (!window.confirm("Delete this expired medicine?")) return;
        try {
            await deleteMedicine(id);
            await loadReports();
            alert("Expired medicine deleted successfully.");
        } catch (error) {
            alert(error.response?.data?.message || "Failed to delete expired medicine.");
        }
    }

    if (loading) {
        return <div className="container-fluid py-4"><div className="alert alert-info">Loading reports...</div></div>;
    }

    return (
        <div className="container-fluid py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold">Reports</h2>
                    <p className="text-muted">Inventory and sales insights from your database.</p>
                </div>
            </div>

            <div className="row g-4 mb-4">
                <div className="col-md-3">
                    <div className="card shadow border-0 bg-primary text-white">
                        <div className="card-body">
                            <h6>Total Medicines</h6>
                            <h2>{summary?.medicines || 0}</h2>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card shadow border-0 bg-success text-white">
                        <div className="card-body">
                            <h6>Low Stock</h6>
                            <h2>{summary?.lowStock || lowStockItems.length}</h2>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card shadow border-0 bg-warning">
                        <div className="card-body">
                            <h6>Expired Items</h6>
                            <h2>{summary?.expired || expiredItems.length}</h2>
                        </div>
                    </div>
                </div>
                <div className="col-md-3">
                    <div className="card shadow border-0 bg-info text-white">
                        <div className="card-body">
                            <h6>Revenue</h6>
                            <h2>Ksh {totalRevenue}</h2>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4">
                <div className="col-lg-6">
                    <div className="card shadow border-0">
                        <div className="card-header bg-primary text-white">Low Stock Medicines</div>
                        <div className="card-body">
                            {lowStockItems.length === 0 ? (
                                <div className="text-muted">No low stock items.</div>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table table-sm align-middle">
                                        <thead>
                                            <tr>
                                                <th>Medicine</th>
                                                <th>Stock</th>
                                                <th>Reorder</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {lowStockItems.map((item) => (
                                                <tr key={item.id}>
                                                    <td>{item.medicine_name}</td>
                                                    <td>{item.stock_quantity}</td>
                                                    <td>{item.reorder_level}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="col-lg-6">
                    <div className="card shadow border-0">
                        <div className="card-header bg-danger text-white">Expired Medicines</div>
                        <div className="card-body">
                            {expiredItems.length === 0 ? (
                                <div className="text-muted">No expired items.</div>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table table-sm align-middle">
                                        <thead>
                                            <tr>
                                                <th>Medicine</th>
                                                <th>Expiry</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {expiredItems.map((item) => (
                                                <tr key={item.id}>
                                                    <td>{item.medicine_name}</td>
                                                    <td>{item.expiry_date}</td>
                                                    <td>
                                                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteExpiredMedicine(item.id)}>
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

            <div className="card shadow border-0 mt-4">
                <div className="card-header bg-success text-white">Recent Sales</div>
                <div className="card-body">
                    {sales.length === 0 ? (
                        <div className="text-muted">No sales recorded yet.</div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table align-middle">
                                <thead>
                                    <tr>
                                        <th>Customer</th>
                                        <th>Date</th>
                                        <th>Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sales.slice(0, 10).map((sale) => (
                                        <tr key={sale.id}>
                                            <td>{sale.customerName}</td>
                                            <td>{new Date(sale.createdAt).toLocaleString()}</td>
                                            <td>Ksh {sale.total}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}