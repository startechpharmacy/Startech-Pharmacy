import { useEffect, useState } from "react";
import api from "../../services/api";
import MedicineModal from "../components/MedicineModal";
import { deleteMedicine } from "../services/medicineService";

export default function Medicines() {

    const [medicines, setMedicines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [selectedMedicine, setSelectedMedicine] = useState(null);

    useEffect(() => {
        loadMedicines();
    }, []);

    async function loadMedicines() {

        try {

            const res = await api.get("/medicines");

            setMedicines(res.data.medicines || []);

        } catch (err) {

            console.error(err);

        } finally {

            setLoading(false);

        }

    }

    // Search Filter
    const filteredMedicines = medicines.filter((medicine) => {

        const keyword = search.toLowerCase();

        return (

            medicine.medicine_name?.toLowerCase().includes(keyword) ||

            medicine.generic_name?.toLowerCase().includes(keyword) ||

            medicine.barcode?.toLowerCase().includes(keyword) ||

            medicine.category_name?.toLowerCase().includes(keyword) ||

            medicine.supplier_name?.toLowerCase().includes(keyword)

        );

    });

    return (

        <div className="container-fluid py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold">
                        Medicines Management
                    </h2>

                    <p className="text-muted">
                        Manage all medicines in your pharmacy
                    </p>

                </div>

              <button
    className="btn btn-primary"
    onClick={() => {
        setSelectedMedicine(null);
        setShowModal(true);
    }}
>
    + Add Medicine
</button>

            </div>

           <div className="row g-4 mb-4">

    <div className="col-lg-3 col-md-6">

        <div className="card bg-primary text-white shadow border-0">

            <div className="card-body">

                <h6>Total Medicines</h6>

                <h2>{medicines.length}</h2>

            </div>

        </div>

    </div>

    <div className="col-lg-3 col-md-6">

        <div className="card bg-success text-white shadow border-0">

            <div className="card-body">

                <h6>In Stock</h6>

                <h2>

                    {
                        medicines.filter(
                            m => Number(m.stock_quantity) > Number(m.reorder_level)
                        ).length
                    }

                </h2>

            </div>

        </div>

    </div>

    <div className="col-lg-3 col-md-6">

        <div className="card bg-warning shadow border-0">

            <div className="card-body">

                <h6>Low Stock</h6>

                <h2>

                    {
                        medicines.filter(m => {

                            const stock = Number(m.stock_quantity);

                            const reorder = Number(m.reorder_level);

                            return stock <= reorder && stock > 0;

                        }).length
                    }

                </h2>

            </div>

        </div>

    </div>

    <div className="col-lg-3 col-md-6">

        <div className="card bg-danger text-white shadow border-0">

            <div className="card-body">

                <h6>Out Of Stock</h6>

                <h2>

                    {
                        medicines.filter(
                            m => Number(m.stock_quantity) === 0
                        ).length
                    }

                </h2>

            </div>

        </div>

    </div>

</div>

            <div className="card shadow border-0 mb-4">

                <div className="card-body">

                    <div className="row">

                        <div className="col-md-6">

                            <input
                                type="text"
                                className="form-control"
                                placeholder="🔍 Search medicines..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />

                        </div>

                        <div className="col-md-6 text-end">

                            <span className="badge bg-primary fs-6">

                                {filteredMedicines.length} Medicine(s)

                            </span>

                        </div>

                    </div>

                </div>

            </div>

            <div className="card shadow border-0">

                <div className="card-header bg-primary text-white">

                    Medicines List

                </div>

                <div className="card-body">

                    {loading ? (

                        <h5>Loading medicines...</h5>

                    ) : (

                        <table className="table table-hover align-middle">
                            <thead className="table-dark">

<tr>

    <th>#</th>

    <th>Medicine</th>

    <th>Category</th>

    <th>Formulation</th>

    <th>Strength</th>

    <th>Supplier</th>

    <th className="text-center">
        Stock
    </th>

    <th>Status</th>

    <th>Buying</th>

    <th>Selling</th>

    <th className="text-center">
        Actions
    </th>

</tr>

</thead>

                           <tbody>

{filteredMedicines.length > 0 ? (

    filteredMedicines.map((medicine, index) => (

        <tr key={medicine.id}>

            <td>{index + 1}</td>

            <td>

    <div className="d-flex align-items-center">

        <div
            className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3"
            style={{
                width: "45px",
                height: "45px",
                fontWeight: "bold"
            }}
        >

            {medicine.medicine_name
                ?.charAt(0)
                ?.toUpperCase()}

        </div>

        <div>

            <div className="fw-bold">

                {medicine.medicine_name}

            </div>

            <small className="text-muted">

                {medicine.generic_name}

            </small>

        </div>

    </div>

</td>

            <td>{medicine.category_name}</td>

          <td>{medicine.formulation}</td>

          <td>{medicine.strength}</td>

            <td>{medicine.supplier_name}</td>

            <td>

    <span
        className={`badge fs-6 ${
            Number(medicine.stock_quantity) === 0
                ? "bg-danger"
                : Number(medicine.stock_quantity) <= Number(medicine.re_order_level)
                ? "bg-warning text-dark"
                : "bg-success"
        }`}
    >

        {medicine.stock_quantity}

    </span>

</td>

            <td>

                {Number(medicine.stock_quantity) === 0 ? (

                    <span className="badge bg-danger">
                        Out of Stock
                    </span>

                ) : Number(medicine.stock_quantity) <= Number(medicine.reorder_level) ? (

                    <span className="badge bg-warning text-dark">
                        Low Stock
                    </span>

                ) : (

                    <span className="badge bg-success">
                        In Stock
                    </span>

                )}

            </td>

            <td>Ksh {medicine.buying_price}</td>

            <td>Ksh {medicine.selling_price}</td>

            <td className="text-center">

                <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => {
                        setSelectedMedicine(medicine);
                        setShowModal(true);
                    }}
                >
                    ✏ Edit
                </button>

                <button
                    className="btn btn-danger btn-sm"
                    onClick={async () => {
                        if (!window.confirm(`Delete ${medicine.medicine_name}?`)) return;

                        try {
                            await deleteMedicine(medicine.id);
                            await loadMedicines();
                            alert("Medicine deleted successfully.");
                        } catch (err) {
                            alert(err.response?.data?.message || "Failed to delete medicine.");
                        }
                    }}
                >
                    🗑 Delete
                </button>

            </td>

        </tr>

    ))

) : (

    <tr>

        <td colSpan="9" className="text-center py-4">

            No medicines found.

        </td>

    </tr>

)}

</tbody>
                        </table>

                    )}

                </div>

            </div>
<MedicineModal

    show={showModal}

    medicine={selectedMedicine}

    onClose={() => {
        setShowModal(false);
        setSelectedMedicine(null);
    }}

    refresh={loadMedicines}

/>
        </div>

    );

}