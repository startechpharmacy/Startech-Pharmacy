import { useEffect, useState } from "react";
import api from "../services/api";

export default function Medicines() {

    const [medicines, setMedicines] = useState([]);
    const [filteredMedicines, setFilteredMedicines] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadMedicines();
    }, []);

    useEffect(() => {

        const keyword = search.toLowerCase();

        setFilteredMedicines(

            medicines.filter((medicine) =>
                (medicine.medicine_name || "")
                    .toLowerCase()
                    .includes(keyword) ||

                (medicine.generic_name || "")
                    .toLowerCase()
                    .includes(keyword) ||

                (medicine.brand || "")
                    .toLowerCase()
                    .includes(keyword)
            )

        );

    }, [search, medicines]);

    async function loadMedicines() {

        try {

            const res = await api.get("/medicines");

            setMedicines(res.data.medicines || []);
            setFilteredMedicines(res.data.medicines || []);

        } catch (err) {

            console.error(err);

        } finally {

            setLoading(false);

        }

    }

    function addToCart(medicine) {

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const existing = cart.find(
            (item) => item.id === medicine.id
        );

        if (existing) {

            existing.quantity += 1;

        } else {

            cart.push({
                ...medicine,
                quantity: 1
            });

        }

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        alert("Medicine added to cart.");

    }

    return (

        <div className="container py-5">

            <div className="text-center mb-5">

                <h1 className="fw-bold text-success">
                    Medicines
                </h1>

                <p className="text-muted">
                    Browse available medicines
                </p>

            </div>

            <div className="row justify-content-center mb-4">

                <div className="col-md-6">

                    <input
                        type="text"
                        className="form-control form-control-lg"
                        placeholder="Search medicine..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>

            </div>

            {loading ? (

                <div className="text-center py-5">

                    <div className="spinner-border text-success"></div>

                </div>

            ) : (

                <div className="row g-4">

                    {filteredMedicines.length === 0 ? (

                        <div className="text-center">

                            <h4>No medicines found.</h4>

                        </div>

                    ) : (

                        filteredMedicines.map((medicine) => (

                            <div
                                className="col-lg-3 col-md-4 col-sm-6"
                                key={medicine.id}
                            >

                                <div className="card h-100 shadow-sm border-0">

                                    <div className="card-body">

                                        <h5 className="fw-bold">

                                            {medicine.medicine_name}

                                        </h5>

                                        <p className="text-muted mb-1">

                                            {medicine.generic_name}

                                        </p>

                                        <p className="small">

                                            Brand:
                                            <strong>
                                                {" "}
                                                {medicine.brand || "-"}
                                            </strong>

                                        </p>

                                        <p className="small">

                                            Category:
                                            <strong>
                                                {" "}
                                                {medicine.category_name}
                                            </strong>

                                        </p>

                                        <p className="small">

                                            Stock:
                                            <strong>
                                                {" "}
                                                {medicine.stock_quantity}
                                            </strong>

                                        </p>

                                        <h4 className="text-success">

                                            Ksh {medicine.selling_price}

                                        </h4>

                                    </div>

                                    <div className="card-footer bg-white border-0">

                                        <button
                                            className="btn btn-success w-100"
                                            onClick={() =>
                                                addToCart(medicine)
                                            }
                                        >
                                            Add To Cart
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))

                    )}

                </div>

            )}

        </div>

    );

}