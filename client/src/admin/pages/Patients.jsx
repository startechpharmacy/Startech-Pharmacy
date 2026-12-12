import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Patients() {

    const [patients, setPatients] = useState([]);
    const [filteredPatients, setFilteredPatients] = useState([]);

    const [search, setSearch] = useState("");
    const [service, setService] = useState("All");

    const [selectedPatient, setSelectedPatient] = useState(null);

    const [contextMenu, setContextMenu] = useState({
        visible: false,
        x: 0,
        y: 0,
        patient: null
    });

    useEffect(() => {
        loadPatients();
    }, []);

    useEffect(() => {

        let list = [...patients];

        if (service !== "All") {
            list = list.filter(
                p => p.current_service === service
            );
        }

        if (search.trim() !== "") {

            const value = search.toLowerCase();

            list = list.filter(p =>
                (p.patient_number || "").toLowerCase().includes(value) ||
                (p.full_name || "").toLowerCase().includes(value) ||
                (p.phone || "").toLowerCase().includes(value)
            );

        }

        setFilteredPatients(list);

    }, [patients, search, service]);

    async function loadPatients() {

        try {

            const res = await api.get("/patients");

            setPatients(res.data.patients || []);

        } catch (err) {

            console.log(err);

        }

    }

    async function deletePatient(id) {

        if (!window.confirm("Delete this patient?")) return;

        try {

            await api.delete(`/patients/${id}`);

            loadPatients();

            setContextMenu({
                visible: false,
                x: 0,
                y: 0,
                patient: null
            });

        } catch (err) {

            console.log(err);

            alert("Unable to delete patient.");

        }

    }

    function openContextMenu(e, patient) {

        e.preventDefault();

        setContextMenu({

            visible: true,

            x: e.pageX,

            y: e.pageY,

            patient

        });

    }

    useEffect(() => {

        const hide = () => {

            setContextMenu({

                visible: false,

                x: 0,

                y: 0,

                patient: null

            });

        };

        window.addEventListener("click", hide);

        return () => window.removeEventListener("click", hide);

    }, []);

    return (

        <div className="container-fluid p-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold text-primary">

                        <i className="bi bi-people-fill me-2"></i>

                        Patients Dashboard

                    </h2>

                    <p className="text-muted">

                        Central patient register

                    </p>

                </div>

            </div>

            <div className="row mb-4">

                <div className="col-md-3">

                    <div className="card border-primary">

                        <div className="card-body text-center">

                            <h3>{patients.length}</h3>

                            <small>Total Patients</small>

                        </div>

                    </div>

                </div>

                <div className="col-md-5">

                    <input

                        className="form-control"

                        placeholder="Search Patient Number, Name or Phone"

                        value={search}

                        onChange={(e)=>setSearch(e.target.value)}

                    />

                </div>

                <div className="col-md-4">

                    <select

                        className="form-select"

                        value={service}

                        onChange={(e)=>setService(e.target.value)}

                    >

                        <option>All</option>
                        <option>Appointment</option>
                        <option>Consultation</option>
                        <option>Prescription</option>
                        <option>Home Visit</option>
                        <option>Laboratory</option>
                        <option>Admission</option>
                        <option>Pharmacy</option>

                    </select>

                </div>

            </div>

            <div className="card shadow">

                <div className="card-header bg-primary text-white">

                    Patient Register

                </div>

                <div className="table-responsive">

                    <table className="table table-hover table-striped">

                        <thead className="table-dark">

                            <tr>

                                <th>No</th>
                                <th>Patient No</th>
                                <th>Name</th>
                                <th>Phone</th>
                                <th>Gender</th>
                                <th>Service</th>
                                <th>Status</th>
                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                filteredPatients.length > 0 ?

                                filteredPatients.map((p,index)=>(

                                    <tr

                                        key={p.id}

                                        onContextMenu={(e)=>openContextMenu(e,p)}

                                    >

                                        <td>{index+1}</td>

                                        <td>{p.patient_number}</td>

                                        <td>{p.full_name}</td>

                                        <td>{p.phone}</td>

                                        <td>{p.gender}</td>

                                        <td>

                                            <span className="badge bg-info">

                                                {p.current_service}

                                            </span>

                                        </td>

                                        <td>

                                            <span className="badge bg-success">

                                                {p.status}

                                            </span>

                                        </td>

                                        <td>

                                            <button

                                                className="btn btn-sm btn-primary"

                                                onClick={()=>setSelectedPatient(p)}

                                            >

                                                <i className="bi bi-eye"></i>

                                            </button>

                                        </td>

                                    </tr>

                                ))

                                :

                                <tr>

                                    <td colSpan="8" className="text-center py-5">

                                        No patients found.

                                    </td>

                                </tr>

                            }

                        </tbody>

                    </table>

                </div>

            </div>

            {selectedPatient && (

                <div
                    className="modal fade show"
                    style={{
                        display:"block",
                        background:"rgba(0,0,0,.5)"
                    }}
                >

                    <div className="modal-dialog modal-lg">

                        <div className="modal-content">

                            <div className="modal-header">

                                <h4>

                                    {selectedPatient.full_name}

                                </h4>

                                <button

                                    className="btn-close"

                                    onClick={()=>setSelectedPatient(null)}

                                />

                            </div>

                            <div className="modal-body">

                                <div className="row">

                                    <div className="col-md-6">

                                        <p><b>Patient No:</b> {selectedPatient.patient_number}</p>

                                        <p><b>Phone:</b> {selectedPatient.phone}</p>

                                        <p><b>Gender:</b> {selectedPatient.gender}</p>

                                        <p><b>Age:</b> {selectedPatient.age}</p>

                                    </div>

                                    <div className="col-md-6">

                                        <p><b>Service:</b> {selectedPatient.current_service}</p>

                                        <p><b>Status:</b> {selectedPatient.status}</p>

                                        <p><b>Email:</b> {selectedPatient.email}</p>

                                        <p><b>Address:</b> {selectedPatient.address}</p>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            )}

            {

                contextMenu.visible && (

                    <div

                        className="card shadow"

                        style={{

                            position:"absolute",

                            top:contextMenu.y,

                            left:contextMenu.x,

                            width:180,

                            zIndex:9999

                        }}

                    >

                        <div

                            className="list-group list-group-flush"

                        >

                            <button

                                className="list-group-item list-group-item-action"

                                onClick={()=>setSelectedPatient(contextMenu.patient)}

                            >

                                <i className="bi bi-eye me-2"></i>

                                View Patient

                            </button>

                            <button

                                className="list-group-item list-group-item-action text-danger"

                                onClick={()=>deletePatient(contextMenu.patient.id)}

                            >

                                <i className="bi bi-trash me-2"></i>

                                Delete Patient

                            </button>

                        </div>

                    </div>

                )

            }

        </div>

    );

}