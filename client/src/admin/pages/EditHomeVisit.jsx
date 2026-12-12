import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

export default function EditHomeVisit() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [form, setForm] = useState({

        patient_name:"",
        phone:"",
        email:"",
        gender:"",
        age:"",
        address:"",
        location_description:"",
        doctor_name:"",
        visit_date:"",
        visit_time:"",
        symptoms:"",
        consultation_fee:"",
        transport_fee:"",
        payment_status:"",
        visit_status:""

    });

    useEffect(()=>{

        loadVisit();

    },[]);

    async function loadVisit(){

        try{

            const res=await api.get(`/home-visits/${id}`);

            setForm(res.data);

        }

        catch(err){

            console.log(err);

        }

    }

    function handleChange(e){

        setForm({

            ...form,

            [e.target.name]:e.target.value

        });

    }

    async function updateVisit(e){

        e.preventDefault();

        try{

            await api.put(

                `/home-visits/${id}`,

                {

                    ...form,

                    total_fee:
                        Number(form.consultation_fee)+
                        Number(form.transport_fee)

                }

            );

            alert("Home Visit Updated Successfully.");

            navigate("/admin/home-visits");

        }

        catch(err){

            console.log(err);

            alert("Unable to update.");

        }

    }

    return(

        <div className="container-fluid p-4">

            <h2 className="fw-bold text-warning mb-4">

                Edit Home Visit

            </h2>

            <form onSubmit={updateVisit}>

                <div className="card shadow">

                    <div className="card-header bg-warning">

                        Patient Information

                    </div>

                    <div className="card-body">

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label>Patient Name</label>

                                <input

                                    className="form-control"

                                    name="patient_name"

                                    value={form.patient_name||""}

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-3 mb-3">

                                <label>Phone</label>

                                <input

                                    className="form-control"

                                    name="phone"

                                    value={form.phone||""}

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-3 mb-3">

                                <label>Email</label>

                                <input

                                    className="form-control"

                                    name="email"

                                    value={form.email||""}

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-3 mb-3">

                                <label>Gender</label>

                                <select

                                    className="form-select"

                                    name="gender"

                                    value={form.gender||""}

                                    onChange={handleChange}

                                >

                                    <option>Male</option>

                                    <option>Female</option>

                                </select>

                            </div>

                            <div className="col-md-3 mb-3">

                                <label>Age</label>

                                <input

                                    className="form-control"

                                    name="age"

                                    value={form.age||""}

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label>Doctor</label>

                                <input

                                    className="form-control"

                                    name="doctor_name"

                                    value={form.doctor_name||""}

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-12 mb-3">

                                <label>Address</label>

                                <textarea

                                    className="form-control"

                                    rows="2"

                                    name="address"

                                    value={form.address||""}

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-12 mb-3">

                                <label>Location Description</label>

                                <textarea

                                    className="form-control"

                                    rows="2"

                                    name="location_description"

                                    value={form.location_description||""}

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label>Visit Date</label>

                                <input

                                    type="date"

                                    className="form-control"

                                    name="visit_date"

                                    value={form.visit_date||""}

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label>Visit Time</label>

                                <input

                                    type="time"

                                    className="form-control"

                                    name="visit_time"

                                    value={form.visit_time||""}

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-4 mb-3">

                                <label>Status</label>

                                <select

                                    className="form-select"

                                    name="visit_status"

                                    value={form.visit_status||""}

                                    onChange={handleChange}

                                >

                                    <option>Scheduled</option>

                                    <option>On The Way</option>

                                    <option>Completed</option>

                                    <option>Cancelled</option>

                                </select>

                            </div>

                            <div className="col-md-12 mb-3">

                                <label>Symptoms</label>

                                <textarea

                                    className="form-control"

                                    rows="3"

                                    name="symptoms"

                                    value={form.symptoms||""}

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-4">

                                <label>Consultation Fee</label>

                                <input

                                    className="form-control"

                                    name="consultation_fee"

                                    value={form.consultation_fee||""}

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-4">

                                <label>Transport Fee</label>

                                <input

                                    className="form-control"

                                    name="transport_fee"

                                    value={form.transport_fee||""}

                                    onChange={handleChange}

                                />

                            </div>

                            <div className="col-md-4">

                                <label>Payment Status</label>

                                <select

                                    className="form-select"

                                    name="payment_status"

                                    value={form.payment_status||""}

                                    onChange={handleChange}

                                >

                                    <option>Pending</option>

                                    <option>Paid</option>

                                </select>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="mt-4">

                    <button

                        className="btn btn-warning btn-lg"

                        type="submit"

                    >

                        Update Home Visit

                    </button>

                    <button

                        type="button"

                        className="btn btn-secondary btn-lg ms-2"

                        onClick={()=>navigate("/admin/home-visits")}

                    >

                        Cancel

                    </button>

                </div>

            </form>

        </div>

    );

}