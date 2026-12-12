import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

export default function ViewHomeVisit() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [visit, setVisit] = useState({});

    useEffect(() => {

        loadVisit();

    }, []);

    async function loadVisit() {

        try {

            const res = await api.get(`/home-visits/${id}`);

            setVisit(res.data);

        }

        catch(err){

            console.log(err);

        }

    }

    return(

        <div className="container-fluid p-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold text-primary">

                        <i className="bi bi-house-heart me-2"></i>

                        Home Visit Details

                    </h2>

                    <p className="text-muted">

                        Complete information about this home visit.

                    </p>

                </div>

                <button

                    className="btn btn-secondary"

                    onClick={()=>navigate("/admin/home-visits")}

                >

                    Back

                </button>

            </div>

            <div className="card shadow">

                <div className="card-header bg-primary text-white">

                    <h5 className="mb-0">

                        Visit Information

                    </h5>

                </div>

                <div className="card-body">

                    <div className="row">

                        <div className="col-md-4 mb-3">

                            <strong>Visit Number</strong>

                            <div>{visit.visit_no}</div>

                        </div>

                        <div className="col-md-4 mb-3">

                            <strong>Patient</strong>

                            <div>{visit.patient_name}</div>

                        </div>

                        <div className="col-md-4 mb-3">

                            <strong>Phone</strong>

                            <div>{visit.phone}</div>

                        </div>

                        <div className="col-md-3 mb-3">

                            <strong>Age</strong>

                            <div>{visit.age}</div>

                        </div>

                        <div className="col-md-3 mb-3">

                            <strong>Gender</strong>

                            <div>{visit.gender}</div>

                        </div>

                        <div className="col-md-6 mb-3">

                            <strong>Email</strong>

                            <div>{visit.email}</div>

                        </div>

                        <div className="col-md-12 mb-3">

                            <strong>Address</strong>

                            <div>{visit.address}</div>

                        </div>

                        <div className="col-md-12 mb-3">

                            <strong>Location Description</strong>

                            <div>{visit.location_description}</div>

                        </div>

                        <div className="col-md-4 mb-3">

                            <strong>Doctor</strong>

                            <div>{visit.doctor_name}</div>

                        </div>

                        <div className="col-md-4 mb-3">

                            <strong>Visit Date</strong>

                            <div>{visit.visit_date}</div>

                        </div>

                        <div className="col-md-4 mb-3">

                            <strong>Visit Time</strong>

                            <div>{visit.visit_time}</div>

                        </div>

                        <div className="col-md-12 mb-3">

                            <strong>Symptoms / Reason</strong>

                            <div>{visit.symptoms}</div>

                        </div>

                    </div>

                </div>

            </div>

            <div className="card shadow mt-4">

                <div className="card-header bg-success text-white">

                    Billing

                </div>

                <div className="card-body">

                    <div className="row">

                        <div className="col-md-3">

                            <strong>Consultation Fee</strong>

                            <div>

                                Ksh {visit.consultation_fee}

                            </div>

                        </div>

                        <div className="col-md-3">

                            <strong>Transport Fee</strong>

                            <div>

                                Ksh {visit.transport_fee}

                            </div>

                        </div>

                        <div className="col-md-3">

                            <strong>Total Fee</strong>

                            <div>

                                Ksh {visit.total_fee}

                            </div>

                        </div>

                        <div className="col-md-3">

                            <strong>Payment Status</strong>

                            <div>

                                <span className={`badge ${visit.payment_status==="Paid"?"bg-success":"bg-warning text-dark"}`}>

                                    {visit.payment_status}

                                </span>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div className="card shadow mt-4">

                <div className="card-header bg-info text-white">

                    Visit Status

                </div>

                <div className="card-body">

                    <div className="row">

                        <div className="col-md-6">

                            <strong>Status</strong>

                            <div>

                                <span className="badge bg-primary">

                                    {visit.visit_status}

                                </span>

                            </div>

                        </div>

                        <div className="col-md-6">

                            <strong>Created</strong>

                            <div>

                                {visit.created_at}

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}