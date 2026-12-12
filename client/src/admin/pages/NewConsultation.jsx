import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

export default function NewConsultation() {

    const { appointmentId } = useParams();
    const navigate = useNavigate();

    const [appointment, setAppointment] = useState({});
    const [saving, setSaving] = useState(false);

    const [form, setForm] = useState({

        doctor_name: "",

        blood_pressure: "",

        pulse: "",

        temperature: "",

        weight: "",

        height: "",

        diagnosis: "",

        treatment_plan: "",

        doctor_notes: "",

        follow_up_date: ""

    });

    useEffect(() => {
        if (appointmentId) {
            loadAppointment();
        }
    }, [appointmentId]);

    async function loadAppointment() {

        try {

            const res = await api.get(`/appointments/${appointmentId}`);

            setAppointment(res.data);

        } catch (err) {

            console.log(err);

        }

    }

    function handleChange(e) {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    }

    async function saveConsultation(e) {

        e.preventDefault();

        if (!appointmentId || !appointment.id) {
            alert("No appointment selected. Please start consultation from a registered appointment.");
            return;
        }

        try {
            setSaving(true);

            const response = await api.post("/consultations", {
                appointment_id: appointmentId,
                patient_name: appointment.patient_name,
                phone: appointment.phone,
                age: appointment.age,
                gender: appointment.gender,
                symptoms: appointment.symptoms,
                ...form
            });

            if (!response.data?.success) {
                throw new Error(response.data?.message || "Failed to save consultation.");
            }

            alert(response.data.message || "Consultation saved successfully.");
            navigate("/admin/consultations");

        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || err.message || "Failed to save consultation.");
        } finally {
            setSaving(false);
        }

    }

    return (

        <div className="container-fluid p-4">

            <h2 className="fw-bold text-success mb-4">

                New Consultation

            </h2>

            <form onSubmit={saveConsultation}>

                <div className="card shadow">

                    <div className="card-header bg-success text-white">

                        Patient Information

                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label>Patient Name</label>

                                <input

                                    className="form-control"

                                    value={appointment.patient_name || ""}

                                    readOnly

                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Phone</label>

                                <input

                                    className="form-control"

                                    value={appointment.phone || ""}

                                    readOnly

                                />

                            </div>

                            <div className="col-md-3 mb-3">

                                <label>Age</label>

                                <input

                                    className="form-control"

                                    value={appointment.age || ""}

                                    readOnly

                                />

                            </div>

                            <div className="col-md-3 mb-3">

                                <label>Gender</label>

                                <input

                                    className="form-control"

                                    value={appointment.gender || ""}

                                    readOnly

                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Symptoms</label>

                                <textarea

                                    className="form-control"

                                    rows="2"

                                    value={appointment.symptoms || ""}

                                    readOnly

                                />

                            </div>

                        </div>

                    </div>

                </div>

                <div className="card shadow mt-4">

                    <div className="card-header bg-primary text-white">

                        Consultation Details

                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-4 mb-3">

                                <label>Doctor Name</label>

                                <input

                                    type="text"

                                    name="doctor_name"

                                    className="form-control"

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label>Blood Pressure</label>

                                <input

                                    type="text"

                                    name="blood_pressure"

                                    className="form-control"

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label>Pulse</label>

                                <input

                                    type="text"

                                    name="pulse"

                                    className="form-control"

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label>Temperature</label>

                                <input

                                    type="text"

                                    name="temperature"

                                    className="form-control"

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label>Weight</label>

                                <input

                                    type="text"

                                    name="weight"

                                    className="form-control"

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label>Height</label>

                                <input

                                    type="text"

                                    name="height"

                                    className="form-control"

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-12 mb-3">

                                <label>Diagnosis</label>

                                <textarea

                                    name="diagnosis"

                                    className="form-control"

                                    rows="3"

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-12 mb-3">

                                <label>Treatment Plan</label>

                                <textarea

                                    name="treatment_plan"

                                    className="form-control"

                                    rows="3"

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-12 mb-3">

                                <label>Doctor Notes</label>

                                <textarea

                                    name="doctor_notes"

                                    className="form-control"

                                    rows="3"

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label>Follow-up Date</label>

                                <input

                                    type="date"

                                    name="follow_up_date"

                                    className="form-control"

                                    onChange={handleChange}

                                />

                            </div>

                        </div>

                    </div>

                </div>

                <div className="mt-4">

                    <button
                        type="submit"
                        className="btn btn-success btn-lg"
                        disabled={saving}
                    >
                        {saving ? "Saving..." : "Save Consultation"}
                    </button>

                    <button
                        type="button"
                        className="btn btn-secondary btn-lg ms-2"
                        onClick={() => navigate("/admin/consultations")}
                        disabled={saving}
                    >
                        Cancel
                    </button>

                </div>

            </form>

        </div>

    );

}