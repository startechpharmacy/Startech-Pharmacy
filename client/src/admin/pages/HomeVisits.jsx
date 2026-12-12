import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

export default function HomeVisits() {

    const [visits, setVisits] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("");

    useEffect(() => {

        loadVisits();

    }, []);

    async function loadVisits() {

        try {

            const res = await api.get("/home-visits");

            setVisits(res.data.visits || []);

        } catch (err) {

            console.log(err);

        }

    }

    async function cancelVisit(id) {

    if (!window.confirm("Cancel this home visit?")) return;

    try {

        await api.put(

            `/home-visits/${id}/status`,

            {

                visit_status: "Cancelled"

            }

        );

        loadVisits();

    }

    catch(err){

        console.log(err);

        alert("Unable to cancel visit.");

    }

}

    const filteredVisits = visits.filter((visit) => {

        const matchesSearch =

            visit.patient_name?.toLowerCase().includes(search.toLowerCase()) ||

            visit.phone?.includes(search) ||

            visit.visit_no?.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =

            status === "" ||

            visit.visit_status === status;

        return matchesSearch && matchesStatus;

    });

    return (

        <div className="container-fluid p-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold text-info">

                        <i className="bi bi-house-heart me-2"></i>

                        Home Visits

                    </h2>

                    <p className="text-muted">

                        Schedule and manage doctor home visits.

                    </p>

                </div>

                <Link

                    to="/admin/new-home-visit"

                    className="btn btn-info text-white"

                >

                    <i className="bi bi-plus-circle me-2"></i>

                    New Home Visit

                </Link>

            </div>

            <div className="row mb-4">

                <div className="col-md-3">

                    <div className="card shadow border-primary">

                        <div className="card-body text-center">

                            <h6>Total Visits</h6>

                            <h2>{visits.length}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card shadow border-warning">

                        <div className="card-body text-center">

                            <h6>Scheduled</h6>

                            <h2>

                                {

                                    visits.filter(

                                        x => x.visit_status === "Scheduled"

                                    ).length

                                }

                            </h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card shadow border-success">

                        <div className="card-body text-center">

                            <h6>Completed</h6>

                            <h2>

                                {

                                    visits.filter(

                                        x => x.visit_status === "Completed"

                                    ).length

                                }

                            </h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card shadow border-danger">

                        <div className="card-body text-center">

                            <h6>Cancelled</h6>

                            <h2>

                                {

                                    visits.filter(

                                        x => x.visit_status === "Cancelled"

                                    ).length

                                }

                            </h2>

                        </div>

                    </div>

                </div>

            </div>

            <div className="card shadow mb-4">

                <div className="card-body">

                    <div className="row">

                        <div className="col-md-8">

                            <input

                                className="form-control"

                                placeholder="Search patient, phone or visit number..."

                                value={search}

                                onChange={(e)=>setSearch(e.target.value)}

                            />

                        </div>

                        <div className="col-md-4">

                            <select

                                className="form-select"

                                value={status}

                                onChange={(e)=>setStatus(e.target.value)}

                            >

                                <option value="">All Status</option>

                                <option>Scheduled</option>

                                <option>On The Way</option>

                                <option>Completed</option>

                                <option>Cancelled</option>

                            </select>

                        </div>

                    </div>

                </div>

            </div>

            <div className="card shadow">

                <div className="card-header bg-info text-white">

                    <h5 className="mb-0">

                        Home Visit Register

                    </h5>

                </div>

                <div className="table-responsive">

                    <table className="table table-striped table-hover mb-0">

                        <thead className="table-dark">

                            <tr>

                                <th>Visit No</th>

                                <th>Patient</th>

                                <th>Doctor</th>

                                <th>Date</th>

                                <th>Time</th>

                                <th>Phone</th>

                                <th>Total Fee</th>

                                <th>Payment</th>

                                <th>Status</th>

                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                filteredVisits.length > 0 ?

                                filteredVisits.map((visit)=>(

                                    <tr key={visit.id}>

                                        <td>{visit.visit_no}</td>

                                        <td>{visit.patient_name}</td>

                                        <td>{visit.doctor_name}</td>

                                        <td>{visit.visit_date}</td>

                                        <td>{visit.visit_time}</td>

                                        <td>{visit.phone}</td>

                                        <td>Ksh {visit.total_fee}</td>

                                        <td>

                                            <span className={`badge ${visit.payment_status === "Paid" ? "bg-success" : "bg-warning text-dark"}`}>

                                                {visit.payment_status}

                                            </span>

                                        </td>

                                        <td>

                                            <span className="badge bg-primary">

                                                {visit.visit_status}

                                            </span>

                                        </td>

                                        <td>

                                           <Link
    to={`/admin/view-home-visit/${visit.id}`}
    className="btn btn-primary btn-sm me-1"
>
    View
</Link>

                                           <Link
    to={`/admin/edit-home-visit/${visit.id}`}
    className="btn btn-warning btn-sm me-1"
>
    Edit
</Link>

                                           <Link
    to={`/admin/home-visit-consultation/${visit.id}`}
    className="btn btn-success btn-sm me-1"
>
    Complete
</Link>

<button

    className="btn btn-danger btn-sm"

    onClick={() => cancelVisit(visit.id)}

>

    Cancel

</button>

                                        </td>

                                    </tr>

                                ))

                                :

                                <tr>

                                    <td

                                        colSpan="10"

                                        className="text-center py-5"

                                    >

                                        <h5 className="text-muted">

                                            No Home Visits Found

                                        </h5>

                                        <p className="text-muted">

                                            Click "New Home Visit" to schedule a doctor visit.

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