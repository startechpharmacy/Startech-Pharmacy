import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Dashboard() {

    const [stats, setStats] = useState({
        medicines: 0,
        categories: 0,
        suppliers: 0,
        customers: 0,
        lowStock: 0,
        outOfStock: 0
    });

    const [medicines, setMedicines] = useState([]);
    const [customerNotifications, setCustomerNotifications] = useState({ expiredSubscriptions: 0 });

    useEffect(() => {
        loadDashboard();
        loadCustomerNotifications();
    }, []);

    async function loadDashboard() {

        try {

            const res = await api.get("/medicines");

            const rows = res.data.medicines || [];

            setMedicines(rows);

            setStats({
                medicines: rows.length,
                categories: new Set(rows.map(item => item.category_name)).size,
                suppliers: new Set(rows.map(item => item.supplier_name)).size,
                customers: 0,
                lowStock: rows.filter(
                    item =>
                        Number(item.stock_quantity) <= Number(item.reorder_level) &&
                        Number(item.stock_quantity) > 0
                ).length,
                outOfStock: rows.filter(
                    item => Number(item.stock_quantity) === 0
                ).length
            });

        } catch (error) {
            console.error("Dashboard Error:", error);
        }

    }

    async function loadCustomerNotifications() {
        try {
            const response = await api.get("/customers/notifications");
            setCustomerNotifications(response.data || { expiredSubscriptions: 0 });
        } catch (error) {
            console.error("Customer notifications error:", error);
        }
    }

    return (

        <div className="container-fluid p-4">

            <h2 className="mb-4 fw-bold">
                Pharmacy Dashboard
            </h2>

            {customerNotifications.expiredSubscriptions > 0 && (
                <div className="alert alert-warning">
                    <strong>Subscription alert:</strong> {customerNotifications.expiredSubscriptions} customer subscription{customerNotifications.expiredSubscriptions > 1 ? "s" : ""} require follow-up. Use the dashboard reminders to manage overdue accounts.
                </div>
            )}

            <div className="row g-4">

                <div className="col-md-4 col-lg-2">
                    <div className="card shadow text-center">
                        <div className="card-body">
                            <h6>Total Medicines</h6>
                            <h2>{stats.medicines}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 col-lg-2">
                    <div className="card shadow text-center">
                        <div className="card-body">
                            <h6>Categories</h6>
                            <h2>{stats.categories}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 col-lg-2">
                    <div className="card shadow text-center">
                        <div className="card-body">
                            <h6>Suppliers</h6>
                            <h2>{stats.suppliers}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 col-lg-2">
                    <div className="card bg-warning shadow text-center">
                        <div className="card-body">
                            <h6>Low Stock</h6>
                            <h2>{stats.lowStock}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 col-lg-2">
                    <div className="card bg-danger text-white shadow text-center">
                        <div className="card-body">
                            <h6>Out Of Stock</h6>
                            <h2>{stats.outOfStock}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 col-lg-2">
                    <div className="card bg-success text-white shadow text-center">
                        <div className="card-body">
                            <h6>Customers</h6>
                            <h2>{stats.customers}</h2>
                        </div>
                    </div>
                </div>

            </div>

            <div className="card shadow mt-5">

                <div className="card-header bg-primary text-white">
                    <h5 className="mb-0">
                        Medicines
                    </h5>
                </div>

                <div className="card-body p-0">

                    <table className="table table-striped table-hover mb-0">

                        <thead className="table-dark">

                            <tr>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Formulation</th>
                                <th>Strength</th>
                                <th>Supplier</th>
                                <th>Stock</th>
                                <th>Buying</th>
                                <th>Selling</th>
                            </tr>

                        </thead>

                        <tbody>

                            {medicines.length > 0 ? (

                                medicines.map((medicine) => (

                                    <tr key={medicine.id}>
                                        <td>{medicine.medicine_name}</td>
                                        <td>{medicine.category_name}</td>
                                        <td>{medicine.formulation}</td>
                                        <td>{medicine.strength}</td>
                                        <td>{medicine.supplier_name}</td>
                                        <td>{medicine.stock_quantity}</td>
                                        <td>Ksh {medicine.buying_price}</td>
                                        <td>Ksh {medicine.selling_price}</td>
                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="6" className="text-center">
                                        No medicines found.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}