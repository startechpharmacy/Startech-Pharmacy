import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function NewAppointment() {

    const navigate = useNavigate();

    const [saving, setSaving] = useState(false);

    const [form, setForm] = useState({

        patient_name: "",
        phone: "",
        email: "",
        gender: "",
        age: "",
        service_type: "Clinic",
        doctor_id: "",
        appointment_date: "",
        appointment_time: "",
        symptoms: "",
        consultation_fee: "",
        payment_status: "Pending"

    });

    function handleChange(e) {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    }

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            setSaving(true);

            await api.post("/appointments", form);

            alert("Appointment booked successfully.");

            navigate("/admin/appointments");

        } catch (err) {

            console.log(err);

            alert("Failed to save appointment.");

        } finally {

            setSaving(false);

        }

    }

    return (

        <div className="container-fluid p-4">

            <div className="card shadow">

                <div className="card-header bg-primary text-white">

                    <h4 className="mb-0">

                        New Appointment

                    </h4>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Patient Name

                                </label>

                                <input
                                    type="text"
                                    name="patient_name"
                                    className="form-control"
                                    value={form.patient_name}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Phone Number

                                </label>

                                <input
                                    type="text"
                                    name="phone"
                                    className="form-control"
                                    value={form.phone}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Email

                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    value={form.email}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-3 mb-3">

                                <label className="form-label">

                                    Gender

                                </label>

                                <select
                                    className="form-select"
                                    name="gender"
                                    value={form.gender}
                                    onChange={handleChange}
                                >

                                    <option value="">Select</option>
                                    <option>Male</option>
                                    <option>Female</option>
                                    <option>Other</option>

                                </select>

                            </div>

                            <div className="col-md-3 mb-3">

                                <label className="form-label">

                                    Age

                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="age"
                                    value={form.age}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">

                                    Service

                                </label>

                                <select
                                    className="form-select"
                                    name="service_type"
                                    value={form.service_type}
                                    onChange={handleChange}
                                >

                                    <option>Clinic</option>
                                    <option>Online</option>
                                    <option>Home Visit</option>
                                    <option>Phone</option>

                                </select>

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">

                                    Appointment Date

                                </label>

                                <input
                                    type="date"
                                    className="form-control"
                                    name="appointment_date"
                                    value={form.appointment_date}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label className="form-label">

                                    Appointment Time

                                </label>

                                <input
                                    type="time"
                                    className="form-control"
                                    name="appointment_time"
                                    value={form.appointment_time}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Consultation Fee

                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="consultation_fee"
                                    value={form.consultation_fee}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">

                                    Payment Status

                                </label>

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

                            <div className="col-12 mb-3">

                                <label className="form-label">

                                    Symptoms / Complaint

                                </label>

                                <textarea
                                    rows="5"
                                    className="form-control"
                                    name="symptoms"
                                    value={form.symptoms}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                        <div className="text-end">

                            <button
                                className="btn btn-success btn-lg"
                                disabled={saving}
                            >

                                {saving ? "Saving..." : "Save Appointment"}

                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

}