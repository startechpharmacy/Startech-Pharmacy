import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Inventory() {

    const [inventory, setInventory] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState("IN");

    const [selectedMedicine, setSelectedMedicine] = useState(null);

    const [form, setForm] = useState({

        quantity: "",

        reason: ""

    });

    useEffect(() => {

        loadInventory();

    }, []);

    async function loadInventory() {

        try {

            const res = await api.get("/medicines");

            setInventory(res.data.medicines || []);

        } catch (err) {

            console.error(err);

        } finally {

            setLoading(false);

        }

    }

    function openModal(medicine, type) {

        setSelectedMedicine(medicine);

        setModalType(type);

        setForm({

            quantity: "",

            reason: ""

        });

        setShowModal(true);

    }

    function closeModal() {

        setShowModal(false);

        setSelectedMedicine(null);

    }

    async function saveStock() {

        try {

            await api.put(

                `/stock/${modalType === "IN" ? "in" : "out"}/${selectedMedicine.id}`,

                form

            );

            alert("Stock updated successfully.");

            closeModal();

            loadInventory();

        }

        catch (err) {

            alert(

                err.response?.data?.message ||

                "Unable to update stock."

            );

        }

    }

    const filteredInventory = inventory.filter((item) => {

        const keyword = search.toLowerCase();

        const matchesSearch =

            item.medicine_name?.toLowerCase().includes(keyword) ||

            item.generic_name?.toLowerCase().includes(keyword) ||

            item.category_name?.toLowerCase().includes(keyword) ||

            item.supplier_name?.toLowerCase().includes(keyword);

        const stock = Number(item.stock_quantity);

        const reorder = Number(item.reorder_level);

        let matchesStatus = true;

        if (statusFilter === "IN") {

            matchesStatus = stock > reorder;

        }

        if (statusFilter === "LOW") {

            matchesStatus = stock <= reorder && stock > 0;

        }

        if (statusFilter === "OUT") {

            matchesStatus = stock === 0;

        }

        return matchesSearch && matchesStatus;

    });

    const total = inventory.length;

    const inStock = inventory.filter(

        m => Number(m.stock_quantity) >

        Number(m.reorder_level)

    ).length;

    const lowStock = inventory.filter(

        m =>

            Number(m.stock_quantity) <=

            Number(m.reorder_level)

            &&

            Number(m.stock_quantity) > 0

    ).length;

    const outStock = inventory.filter(

        m => Number(m.stock_quantity) === 0

    ).length;    
    
    return (

        <div className="container-fluid py-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold">
                        Inventory Management
                    </h2>

                    <p className="text-muted">
                        Monitor medicine stock
                    </p>

                </div>

            </div>

            {/* Dashboard */}

            <div className="row g-4 mb-4">

                <div className="col-lg-3">

                    <div className="card shadow border-0 bg-primary text-white">

                        <div className="card-body">

                            <h6>Total Medicines</h6>

                            <h2>{total}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-lg-3">

                    <div className="card shadow border-0 bg-success text-white">

                        <div className="card-body">

                            <h6>In Stock</h6>

                            <h2>{inStock}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-lg-3">

                    <div className="card shadow border-0 bg-warning">

                        <div className="card-body">

                            <h6>Low Stock</h6>

                            <h2>{lowStock}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-lg-3">

                    <div className="card shadow border-0 bg-danger text-white">

                        <div className="card-body">

                            <h6>Out of Stock</h6>

                            <h2>{outStock}</h2>

                        </div>

                    </div>

                </div>

            </div>

            {/* Inventory Table */}

            <div className="card shadow border-0">

                <div className="card-header bg-primary text-white">

                    <div className="row">

                        <div className="col-md-6">

                            <h5 className="mb-0">

                                Inventory

                            </h5>

                        </div>

                        <div className="col-md-6 text-end">

                            <input

                                className="form-control"

                                placeholder="Search medicine..."

                                value={search}

                                onChange={(e)=>setSearch(e.target.value)}

                            />

                        </div>

                    </div>

                </div>

                <div className="card-body">

                    <div className="row mb-3">

                        <div className="col-md-3">

                            <select

                                className="form-select"

                                value={statusFilter}

                                onChange={(e)=>setStatusFilter(e.target.value)}

                            >

                                <option value="ALL">

                                    All Medicines

                                </option>

                                <option value="IN">

                                    In Stock

                                </option>

                                <option value="LOW">

                                    Low Stock

                                </option>

                                <option value="OUT">

                                    Out of Stock

                                </option>

                            </select>

                        </div>

                    </div>

                    {

                        loading ?

                        (

                            <h5>

                                Loading...

                            </h5>

                        )

                        :

                        (

                            <div className="table-responsive">

                                <table className="table table-hover align-middle">

                                    <thead className="table-dark">

                                        <tr>

                                            <th>#</th>

                                            <th>Medicine</th>

                                            <th>Category</th>
                                            <th>Formulation</th>

                                            <th>Strength</th>

                                            <th>Supplier</th>

                                            <th>Stock</th>

                                            <th>Reorder</th>

                                            <th>Status</th>

                                            <th>Buying</th>

                                            <th>Selling</th>

                                            <th>Actions</th>

                                        </tr>

                                    </thead>

                                    <tbody>

                                        {

                                            filteredInventory.length > 0 ?

                                            filteredInventory.map((item,index)=>(

                                                <tr key={item.id}>

                                                    <td>{index+1}</td>

                                                    <td>

                                                        <strong>

                                                            {item.medicine_name}

                                                        </strong>

                                                        <br/>

                                                        <small>

                                                            {item.generic_name}

                                                        </small>

                                                    </td>

                                                    <td>

                                                        {item.category_name}

                                                    </td>
                                                         <td>{item.formulation}</td>

                                                        <td>{item.strength}</td>
                                                    <td>

                                                        {item.supplier_name}

                                                    </td>

                                                    <td>

                                                        {item.stock_quantity}

                                                    </td>

                                                    <td>

                                                        {item.reorder_level}

                                                    </td>

                                                    <td>

                                                        {

                                                            Number(item.stock_quantity)===0 ?

                                                            <span className="badge bg-danger">

                                                                Out

                                                            </span>

                                                            :

                                                            Number(item.stock_quantity)<=Number(item.re_order_level)?

                                                            <span className="badge bg-warning text-dark">

                                                                Low

                                                            </span>

                                                            :

                                                            <span className="badge bg-success">

                                                                In Stock

                                                            </span>

                                                        }

                                                    </td>

                                                    <td>

                                                        Ksh {item.buying_price}

                                                    </td>

                                                    <td>

                                                        Ksh {item.selling_price}

                                                    </td>

                                                    <td>

                                                        <button

                                                            type="button"

                                                            className="btn btn-success btn-sm me-2"

                                                            onClick={()=>openModal(item,"IN")}

                                                        >

                                                            📥

                                                        </button>

                                                        <button

                                                            type="button"

                                                            className="btn btn-danger btn-sm"

                                                            onClick={()=>openModal(item,"OUT")}

                                                        >

                                                            📤

                                                        </button>

                                                    </td>

                                                </tr>

                                            ))

                                            :

                                            (

                                                <tr>

                                                    <td

                                                        colSpan="10"

                                                        className="text-center"

                                                    >

                                                        No medicines found.

                                                    </td>

                                                </tr>

                                            )

                                        }

                                    </tbody>

                                </table>

                            </div>

                        )

                    }
                                        {/* Stock Modal */}

                    {showModal && (

                        <div
                            className="modal fade show d-block"
                            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
                        >

                            <div className="modal-dialog">

                                <div className="modal-content">

                                    <div className="modal-header">

                                        <h5 className="modal-title">

                                            {modalType === "IN"
                                                ? "📥 Stock In"
                                                : "📤 Stock Out"}

                                        </h5>

                                        <button
                                            type="button"
                                            className="btn-close"
                                            onClick={closeModal}
                                        ></button>

                                    </div>

                                    <div className="modal-body">

                                        <div className="mb-3">

                                            <label className="form-label">

                                                Medicine

                                            </label>

                                            <input
                                                className="form-control"
                                                value={
                                                    selectedMedicine?.medicine_name || ""
                                                }
                                                disabled
                                            />

                                        </div>

                                        <div className="mb-3">

                                            <label className="form-label">

                                                Current Stock

                                            </label>

                                            <input
                                                className="form-control"
                                                value={
                                                    selectedMedicine?.stock_quantity || 0
                                                }
                                                disabled
                                            />

                                        </div>

                                        <div className="mb-3">

                                            <label className="form-label">

                                                Quantity

                                            </label>

                                            <input
                                                type="number"
                                                className="form-control"
                                                value={form.quantity}
                                                onChange={(e) =>
                                                    setForm({
                                                        ...form,
                                                        quantity: e.target.value
                                                    })
                                                }
                                            />

                                        </div>

                                        <div className="mb-3">

                                            <label className="form-label">

                                                Reason

                                            </label>

                                            <textarea
                                                rows="3"
                                                className="form-control"
                                                value={form.reason}
                                                onChange={(e) =>
                                                    setForm({
                                                        ...form,
                                                        reason: e.target.value
                                                    })
                                                }
                                            />

                                        </div>

                                    </div>

                                    <div className="modal-footer">

                                        <button
                                            className="btn btn-secondary"
                                            onClick={closeModal}
                                        >

                                            Cancel

                                        </button>

                                        <button
                                            className={
                                                modalType === "IN"
                                                    ? "btn btn-success"
                                                    : "btn btn-danger"
                                            }
                                            onClick={saveStock}
                                        >

                                            Save

                                        </button>

                                    </div>

                                </div>

                            </div>

                        </div>

                    )}

                </div>

            </div>

        </div>

    );

}