import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function NewHomeVisit() {

    const navigate = useNavigate();

    const [form, setForm] = useState({

        patient_name: "",

        phone: "",

        email: "",

        gender: "",

        age: "",

        address: "",

        location_description: "",

        doctor_name: "",

        visit_date: "",

        visit_time: "",

        symptoms: "",

        consultation_fee: "",

        transport_fee: "",

        payment_status: "Pending"

    });

    const totalFee =
        (Number(form.consultation_fee) || 0) +
        (Number(form.transport_fee) || 0);

    function handleChange(e) {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    }

    async function saveVisit(e) {

        e.preventDefault();

        try {

            await api.post("/home-visits", {

                ...form,

                total_fee: totalFee

            });

            alert("Home visit scheduled successfully.");

            navigate("/admin/home-visits");

        }

        catch (err) {

            console.log(err);

            alert("Unable to save home visit.");

        }

    }

    return (

        <div className="container-fluid p-4">

            <h2 className="fw-bold text-info mb-4">

                <i className="bi bi-house-heart me-2"></i>

                New Home Visit

            </h2>

            <form onSubmit={saveVisit}>

                <div className="card shadow mb-4">

                    <div className="card-header bg-info text-white">

                        Patient Information

                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label>Patient Name</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="patient_name"
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-3 mb-3">

                                <label>Phone</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="phone"
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-3 mb-3">

                                <label>Email</label>

                                <input
                                    type="email"
                                    className="form-control"
                                    name="email"
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-3 mb-3">

                                <label>Gender</label>

                                <select
                                    className="form-select"
                                    name="gender"
                                    onChange={handleChange}
                                >

                                    <option value="">Select</option>

                                    <option>Male</option>

                                    <option>Female</option>

                                </select>

                            </div>

                            <div className="col-md-3 mb-3">

                                <label>Age</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="age"
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Assigned Doctor</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="doctor_name"
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                    </div>

                </div>

                <div className="card shadow mb-4">

                    <div className="card-header bg-primary text-white">

                        Visit Details

                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-12 mb-3">

                                <label>Home Address</label>

                                <textarea
                                    className="form-control"
                                    rows="2"
                                    name="address"
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-12 mb-3">

                                <label>Location Description / Landmark</label>

                                <textarea
                                    className="form-control"
                                    rows="2"
                                    name="location_description"
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label>Visit Date</label>

                                <input
                                    type="date"
                                    className="form-control"
                                    name="visit_date"
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label>Visit Time</label>

                                <input
                                    type="time"
                                    className="form-control"
                                    name="visit_time"
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label>Payment Status</label>

                                <select
                                    className="form-select"
                                    name="payment_status"
                                    value={form.payment_status}
                                    onChange={handleChange}
                                >

                                    <option>Pending</option>

                                    <option>Paid</option>

                                </select>

                            </div>

                            <div className="col-md-12 mb-3">

                                <label>Symptoms / Reason for Visit</label>

                                <textarea
                                    className="form-control"
                                    rows="4"
                                    name="symptoms"
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                    </div>

                </div>

                <div className="card shadow mb-4">

                    <div className="card-header bg-success text-white">

                        Billing

                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-4 mb-3">

                                <label>Consultation Fee</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="consultation_fee"
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label>Transport Fee</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="transport_fee"
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label>Total Fee</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    value={totalFee}
                                    readOnly
                                />

                            </div>

                        </div>

                    </div>

                </div>

                <button
                    className="btn btn-info text-white btn-lg"
                    type="submit"
                >
                    Save Home Visit
                </button>

                <button
                    type="button"
                    className="btn btn-secondary btn-lg ms-2"
                    onClick={() => navigate("/admin/home-visits")}
                >
                    Cancel
                </button>

            </form>

        </div>

    );

}