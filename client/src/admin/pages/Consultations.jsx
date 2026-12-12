import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function Consultations() {

    const navigate = useNavigate();

    const [appointments, setAppointments] = useState([]);
    const [consultations, setConsultations] = useState([]);
    const [selectedAppointment, setSelectedAppointment] = useState("");

    useEffect(() => {

        loadAppointments();
        loadConsultations();

    }, []);

    async function loadAppointments() {

        try {

            const res = await api.get("/appointments");

            setAppointments(res.data.appointments || []);

        } catch (err) {

            console.log(err);

        }

    }

    async function loadConsultations() {

        try {

            const res = await api.get("/consultations");

            setConsultations(res.data.consultations || []);

        } catch (err) {

            console.log(err);

        }

    }
function startConsultation() {

    if (!selectedAppointment) {

        alert("Please select a registered appointment.");

        return;

    }

    navigate(`/admin/new-consultation/${selectedAppointment}`);

}
    return (

        <div className="container-fluid p-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold text-success">

                        <i className="bi bi-clipboard2-pulse me-2"></i>

                        Consultations

                    </h2>

                    <p className="text-muted">

                        Start consultations from registered appointments.

                    </p>

                </div>

            </div>

            {/* START CONSULTATION */}

            <div className="card shadow mb-4">

                <div className="card-header bg-success text-white">

                    <h5 className="mb-0">

                        Start Consultation

                    </h5>

                </div>

                <div className="card-body">

                    <div className="row">

                        <div className="col-md-9">

                            <label className="form-label">

                                Select Registered Appointment

                            </label>

                            <select

                                className="form-select"

                                value={selectedAppointment}

                                onChange={(e)=>setSelectedAppointment(e.target.value)}

                            >

                                <option value="">

                                    Select Appointment

                                </option>

                                {

                                    appointments.map(item=>(

                                        <option

                                            key={item.id}

                                            value={item.id}

                                        >

                                            {item.patient_name}
                                            {" | "}
                                            {item.phone}
                                            {" | "}
                                            {item.appointment_date}

                                        </option>

                                    ))

                                }

                            </select>

                        </div>

                        <div className="col-md-3 d-grid">

                            <button

                                type="button"

                                className="btn btn-success"

                                disabled={!selectedAppointment}

                                onClick={startConsultation}

                            >

                                <i className="bi bi-play-circle me-2"></i>

                                Start Consultation

                            </button>

                        </div>

                    </div>

                </div>

            </div>

            {/* CONSULTATION TABLE */}

            <div className="card shadow">

                <div className="card-header bg-success text-white">

                    <h5 className="mb-0">

                        Consultation Records

                    </h5>

                </div>

                <div className="card-body p-0">

                    <table className="table table-striped table-hover mb-0">

                        <thead className="table-dark">

                            <tr>

                                <th>No</th>

                                <th>Patient</th>

                                <th>Doctor</th>

                                <th>Date</th>

                                <th>Diagnosis</th>

                                <th>Status</th>

                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                consultations.length > 0 ?

                                consultations.map(item=>(

                                    <tr key={item.id}>

                                        <td>{item.consultation_no}</td>

                                        <td>{item.patient_name}</td>

                                        <td>{item.doctor_name}</td>

                                        <td>{item.consultation_date}</td>

                                        <td>{item.diagnosis}</td>

                                        <td>

                                            <span className="badge bg-success">

                                                {item.status}

                                            </span>

                                        </td>

                                        <td>

                                            <button
                                                className="btn btn-primary btn-sm me-2"
                                                onClick={() => navigate(`/admin/consultation-details/${item.id}`)}
                                            >

                                                View

                                            </button>

                                            <button
                                                className="btn btn-warning btn-sm"
                                                onClick={() => navigate(`/admin/new-consultation/${item.appointment_id || item.appointmentId || item.id}`)}
                                            >

                                                Edit

                                            </button>

                                        </td>

                                    </tr>

                                ))

                                :

                                <tr>

                                    <td
                                        colSpan="7"
                                        className="text-center py-5"
                                    >

                                        <h5 className="text-muted">

                                            No consultations found.

                                        </h5>

                                        <p className="text-muted">

                                            Completed consultations will appear here.

                                        </p>

                                    </td>

                                </tr>

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}