import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

export default function HomeVisitConsultation() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [visit, setVisit] = useState({});

    const [form, setForm] = useState({

        temperature: "",
        blood_pressure: "",
        pulse_rate: "",
        weight: "",
        diagnosis: "",
        treatment: "",
        prescription: "",
        laboratory_tests: "",
        doctor_notes: "",
        follow_up_date: ""

    });

    useEffect(() => {

        loadVisit();

    }, []);

    async function loadVisit() {

        try {

            const res = await api.get(`/home-visits/${id}`);

            setVisit(res.data);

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

        try {

            await api.post("/home-visit-consultations", {

                home_visit_id: id,

                ...form

            });

            await api.put(`/home-visits/${id}/status`, {

                visit_status: "Completed"

            });

            alert("Home Visit Consultation Completed Successfully.");

            navigate("/admin/home-visits");

        }

        catch (err) {

            console.log(err);

            alert("Unable to save consultation.");

        }

    }

    return (

        <div className="container-fluid p-4">

            <h2 className="fw-bold text-success mb-4">

                <i className="bi bi-clipboard2-pulse me-2"></i>

                Home Visit Consultation

            </h2>

            <div className="card shadow mb-4">

                <div className="card-header bg-success text-white">

                    Patient Information

                </div>

                <div className="card-body">

                    <div className="row">

                        <div className="col-md-4">
                            <strong>Patient</strong>
                            <div>{visit.patient_name}</div>
                        </div>

                        <div className="col-md-4">
                            <strong>Phone</strong>
                            <div>{visit.phone}</div>
                        </div>

                        <div className="col-md-4">
                            <strong>Doctor</strong>
                            <div>{visit.doctor_name}</div>
                        </div>

                    </div>

                </div>

            </div>

            <form onSubmit={saveConsultation}>

                <div className="card shadow">

                    <div className="card-header bg-primary text-white">

                        Clinical Examination

                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-3 mb-3">
                                <label>Temperature</label>
                                <input
                                    className="form-control"
                                    name="temperature"
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-3 mb-3">
                                <label>Blood Pressure</label>
                                <input
                                    className="form-control"
                                    name="blood_pressure"
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-3 mb-3">
                                <label>Pulse Rate</label>
                                <input
                                    className="form-control"
                                    name="pulse_rate"
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-3 mb-3">
                                <label>Weight (Kg)</label>
                                <input
                                    className="form-control"
                                    name="weight"
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-12 mb-3">
                                <label>Diagnosis</label>
                                <textarea
                                    className="form-control"
                                    rows="3"
                                    name="diagnosis"
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-12 mb-3">
                                <label>Treatment Given</label>
                                <textarea
                                    className="form-control"
                                    rows="3"
                                    name="treatment"
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-12 mb-3">
                                <label>Prescription</label>
                                <textarea
                                    className="form-control"
                                    rows="3"
                                    name="prescription"
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-12 mb-3">
                                <label>Laboratory Tests Required</label>
                                <textarea
                                    className="form-control"
                                    rows="3"
                                    name="laboratory_tests"
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-12 mb-3">
                                <label>Doctor Notes</label>
                                <textarea
                                    className="form-control"
                                    rows="4"
                                    name="doctor_notes"
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-4 mb-3">
                                <label>Follow-up Date</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    name="follow_up_date"
                                    onChange={handleChange}
                                />
                            </div>

                        </div>

                    </div>

                </div>

                <div className="mt-4">

                    <button
                        className="btn btn-success btn-lg"
                        type="submit"
                    >
                        Complete Consultation
                    </button>

                    <button
                        type="button"
                        className="btn btn-secondary btn-lg ms-2"
                        onClick={() => navigate("/admin/home-visits")}
                    >
                        Cancel
                    </button>

                </div>

            </form>

        </div>

    );

}