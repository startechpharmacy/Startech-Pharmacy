import { useEffect, useState } from "react";
import api from "../../services/api";
import { updateMedicine } from "../services/medicineService";

export default function MedicineModal({

    show,
    onClose,
    refresh,
    medicine

}) {

    const [categories, setCategories] = useState([]);
    const [suppliers, setSuppliers] = useState([]);
    const [isEditing, setIsEditing] = useState(false);

    const [form, setForm] = useState({

         medicine_name: "",
    generic_name: "",
    brand: "",
    formulation: "",
    strength: "",
    barcode: "",
    category_id: "",
    supplier_id: "",
    buying_price: "",
    selling_price: "",
    stock_quantity: "",
    reorder_level: "",
    expiry_date: ""

    });

    useEffect(() => {

        if (show) {

            loadDropdowns();

        }

    }, [show]);

    useEffect(() => {
        if (show) {
            setIsEditing(Boolean(medicine));

            setForm({
                medicine_name: medicine?.medicine_name || "",
                generic_name: medicine?.generic_name || "",
                brand: medicine?.brand || "",
                formulation : medicine?.formulation || "",
                strength: medicine?.strength || "",
                barcode: medicine?.barcode || "",
                category_id: medicine?.category_id || "",
                supplier_id: medicine?.supplier_id || "",
                buying_price: medicine?.buying_price ?? "",
                selling_price: medicine?.selling_price ?? "",
                stock_quantity: medicine?.stock_quantity ?? "",
                reorder_level: medicine?.reorder_level ?? "",
                expiry_date: medicine?.expiry_date ? medicine.expiry_date.slice(0, 10) : ""

            });
        }
    }, [show, medicine]);

    async function loadDropdowns() {

        try {

            const cat = await api.get("/categories");

setCategories(Array.isArray(cat.data) ? cat.data : []);
            const sup = await api.get("/suppliers");

            setSuppliers(sup.data.suppliers || []);

        } catch (err) {

            console.log(err);

        }

    }

    async function saveMedicine() {

        try {

            if (isEditing && medicine?.id) {
                await updateMedicine(medicine.id, form);
                alert("Medicine updated successfully.");
            } else {
                await api.post("/medicines", form);
                alert("Medicine added successfully.");
            }

            setForm({

                 medicine_name: "",
    generic_name: "",
    brand: "",
    formulation: "",
    strength: "",
    barcode: "",
    category_id: "",
    supplier_id: "",
    buying_price: "",
    selling_price: "",
    stock_quantity: "",
    reorder_level: "",
    expiry_date: ""

            });

            refresh();

            onClose();

        } catch (err) {

            alert(err.response?.data?.message || "Failed to save.");

        }

    }

    if (!show) return null;

    return (

        <div
            className="modal d-block"
            style={{ background: "rgba(0,0,0,.5)" }}
        >

            <div className="modal-dialog modal-lg">

                <div className="modal-content">

                    <div className="modal-header bg-primary text-white">

                        <h4>{isEditing ? "Edit Medicine" : "Add Medicine"}</h4>

                        <button
                            className="btn-close btn-close-white"
                            onClick={onClose}
                        />

                    </div>

                    <div className="modal-body">

                        <div className="row g-3">
<div className="col-md-6">

    <label className="form-label">Brand</label>

    <input
        type="text"
        className="form-control"
        value={form.brand}
        onChange={(e) =>
            setForm({
                ...form,
                brand: e.target.value
            })
        }
    />
    <div className="col-md-6 mb-3">

    <label className="form-label">

        Formulation

    </label>

    <select
        className="form-select"
        value={form.formulation}
        onChange={(e)=>

            setForm({

                ...form,

                formulation: e.target.value

            })

        }
    >

        <option value="">Select Formulation</option>

        <option>Tablet</option>
        <option>Capsule</option>
        <option>Syrup</option>
        <option>Injection</option>
        <option>Cream</option>
        <option>Ointment</option>
        <option>Suspension</option>
        <option>Drops</option>
        <option>Eye Drops</option>
        <option>Ear Drops</option>
        <option>Nasal Drops</option>
        <option>Inhaler</option>
        <option>Sachet</option>
        <option>Powder</option>

    </select>

</div>

<div className="col-md-6 mb-3">

    <label className="form-label">

        Strength

    </label>

    <input

        type="text"

        className="form-control"

        placeholder="500mg, 250mg, 100ml..."

        value={form.strength}

        onChange={(e)=>

            setForm({

                ...form,

                strength: e.target.value

            })

        }

    />

</div>

</div>
<div className="col-md-6">

    <label className="form-label">Barcode</label>

    <input
        type="text"
        className="form-control"
        value={form.barcode}
        onChange={(e) =>
            setForm({
                ...form,
                barcode: e.target.value
            })
        }
    />

</div>
<div className="col-md-6">

    <label className="form-label">Category</label>

    <select
        className="form-select"
        value={form.category_id}
        onChange={(e) =>
            setForm({
                ...form,
                category_id: e.target.value
            })
        }
    >

        <option value="">Select Category</option>

        {categories.map((cat) => (

            <option
                key={cat.id}
                value={cat.id}
            >

                {cat.category_name}

            </option>

        ))}

    </select>

</div>
<div className="col-md-6">

    <label className="form-label">Supplier</label>

    <select
        className="form-select"
        value={form.supplier_id}
        onChange={(e) =>
            setForm({
                ...form,
                supplier_id: e.target.value
            })
        }
    >

        <option value="">Select Supplier</option>

        {suppliers.map((sup) => (

            <option
                key={sup.id}
                value={sup.id}
            >

                {sup.supplier_name}

            </option>

        ))}

    </select>

</div>
<div className="col-md-4">

    <label className="form-label">Reorder Level</label>

    <input
        type="number"
        className="form-control"
        value={form.reorder_level}
        onChange={(e) =>
            setForm({
                ...form,
                reorder_level: e.target.value
            })
        }
    />

</div>
<div className="col-md-4">

    <label className="form-label">Expiry Date</label>

    <input
        type="date"
        className="form-control"
        value={form.expiry_date}
        onChange={(e) =>
            setForm({
                ...form,
                expiry_date: e.target.value
            })
        }
    />

</div>
                            <div className="col-md-6">

                                <label>Medicine Name</label>

                                <input
                                    className="form-control"
                                    value={form.medicine_name}
                                    onChange={(e)=>
                                        setForm({
                                            ...form,
                                            medicine_name:e.target.value
                                        })
                                    }
                                />

                            </div>

                            <div className="col-md-6">

                                <label>Generic Name</label>

                                <input
                                    className="form-control"
                                    value={form.generic_name}
                                    onChange={(e)=>
                                        setForm({
                                            ...form,
                                            generic_name:e.target.value
                                        })
                                    }
                                />

                            </div>

                           

                          
                            <div className="col-md-4">

                                <label>Buying Price</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    value={form.buying_price}
                                    onChange={(e)=>
                                        setForm({
                                            ...form,
                                            buying_price:e.target.value
                                        })
                                    }
                                />

                            </div>

                            <div className="col-md-4">

                                <label>Selling Price</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    value={form.selling_price}
                                    onChange={(e)=>
                                        setForm({
                                            ...form,
                                            selling_price:e.target.value
                                        })
                                    }
                                />

                            </div>

                            <div className="col-md-4">

                                <label>Stock</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    value={form.stock_quantity}
                                    onChange={(e)=>
                                        setForm({
                                            ...form,
                                            stock_quantity:e.target.value
                                        })
                                    }
                                />

                            </div>

                        </div>

                    </div>

                    <div className="modal-footer">

                        <button
                            className="btn btn-secondary"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            className="btn btn-success"
                            onClick={saveMedicine}
                        >
                            {isEditing ? "Update Medicine" : "Save Medicine"}
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}