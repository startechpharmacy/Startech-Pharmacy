import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

export default function ConsultationDetails() {
    const { consultationId } = useParams();
    const navigate = useNavigate();
    const [consultation, setConsultation] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadConsultation();
    }, [consultationId]);

    async function loadConsultation() {
        try {
            setLoading(true);
            const res = await api.get(`/consultations/${consultationId}`);
            setConsultation(res.data);
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Failed to load consultation.");
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return <div className="container-fluid p-4">Loading consultation...</div>;
    }

    if (!consultation) {
        return <div className="container-fluid p-4">Consultation not found.</div>;
    }

    return (
        <div className="container-fluid p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-success">Consultation Details</h2>
                    <p className="text-muted">Review the recorded consultation summary.</p>
                </div>
                <button className="btn btn-outline-success" onClick={() => navigate("/admin/consultations")}>
                    Back to Consultations
                </button>
            </div>

            <div className="card shadow">
                <div className="card-body">
                    <div className="row g-3">
                        <div className="col-md-6"><strong>Consultation No:</strong> {consultation.consultation_no}</div>
                        <div className="col-md-6"><strong>Patient:</strong> {consultation.patient_name}</div>
                        <div className="col-md-6"><strong>Doctor:</strong> {consultation.doctor_name}</div>
                        <div className="col-md-6"><strong>Date:</strong> {consultation.consultation_date}</div>
                        <div className="col-md-6"><strong>Diagnosis:</strong> {consultation.diagnosis || "—"}</div>
                        <div className="col-md-6"><strong>Status:</strong> {consultation.status || "—"}</div>
                        <div className="col-md-12"><strong>Symptoms:</strong> {consultation.symptoms || "—"}</div>
                        <div className="col-md-12"><strong>Treatment Plan:</strong> {consultation.treatment_plan || "—"}</div>
                        <div className="col-md-12"><strong>Doctor Notes:</strong> {consultation.doctor_notes || "—"}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
