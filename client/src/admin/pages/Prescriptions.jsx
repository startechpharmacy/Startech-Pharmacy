import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Prescriptions() {

    const [medicines, setMedicines] = useState([]);
    const [prescriptions, setPrescriptions] = useState([]);
    const [consultations, setConsultations] = useState([]);

  const [form, setForm] = useState({

    consultation_id: "",
    medicine_id: "",
    dosage: "",
    route: "",
    frequency: "",
    duration: "",
    unit: "Days",
    quantity: "",
    instructions: ""

});


    async function loadMedicines() {

        try {
            const res = await api.get("/medicines");
            setMedicines(res.data.medicines || []);
        }

        catch(err){

            console.log(err);
        }
    }

    async function loadPrescriptions() {
        try {
            const res = await api.get("/prescriptions");
            setPrescriptions(res.data.prescriptions || []);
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

    async function savePrescription(e){
        e.preventDefault();
        try{
            await api.post(
                "/prescriptions",

                form
            );

            alert("Prescription Added Successfully.");
            setForm({
    consultation_id: "",
    medicine_id: "",
    dosage: "",
    route: "",
    frequency: "",
    duration: "",
    unit: "Days",
    quantity: "",
    instructions: ""
});
            loadPrescriptions();
        }

        catch(err){
            console.log(err);
            alert("Unable to save prescription.");
        }
    }

    async function dispense(id){
        try{
            await api.put(
                `/prescriptions/${id}/dispense`
            );

            loadPrescriptions();
        }
        catch(err){

            console.log(err);
        }
    }

    async function remove(id){
        if(!window.confirm("Delete Prescription?")) return;
        await api.delete(`/prescriptions/${id}`);

        loadPrescriptions();
    }
useEffect(() => {

    loadMedicines();
    loadPrescriptions();
    loadConsultations();

}, []);

async function loadConsultations() {

    try {

        const res = await api.get("/home-visit-consultations");
        setConsultations(res.data.consultations || []);

    } catch (err) {
        console.log(err);
    }
}
    return(

        <div className="container-fluid p-4">
            <h2 className="fw-bold text-success mb-4">
                <i className="bi bi-capsule-pill me-2"></i>
                Prescriptions
            </h2>

            <div className="card shadow mb-4">
                <div className="card-header bg-success text-white">
                    New Prescription
                </div>

<div className="card-body">

<form onSubmit={savePrescription}>

<div className="row">

              <div className="col-md-4 mb-3">
    <label>Select Patient</label>
    <input
        className="form-control mb-2"
        type="text"
        placeholder="Search patient or consultation number..."
        onChange={(e) => {

            const value = e.target.value.toLowerCase();
            document.querySelectorAll(".consultation-option").forEach(option => {
                option.hidden = !option.textContent.toLowerCase().includes(value);

            });
        }}
    />

    <select
        className="form-select"
        name="consultation_id"
        value={form.consultation_id}
        onChange={handleChange}
        required

    >
        <option value="">Select Patient</option>
        {

            consultations.map(c => (
                <option
                    key={c.id}
                    value={c.id}
                    className="consultation-option"
                >
                    {c.patient_name} | Consultation #{c.id}

                </option>
            ))

        }

    </select>

</div>
                            <div className="col-md-3 mb-3">
                                <label>Medicine</label>
                                <select

                                    className="form-select"
                                    name="medicine_id"
                                    value={form.medicine_id}
                                    onChange={handleChange}
                                    required
                                >

                                    <option value="">Select Medicine</option>
                                    {
                                        medicines.map(m=>(
                                            <option
                                                key={m.id}
                                                value={m.id}
                                            >
                                                {m.medicine_name}
                                            </option>
                                        ))
                                    }

                                </select>
                            </div>

                          <div className="col-md-2 mb-3">
    <label>Dosage</label>
    <select
        className="form-select"
        name="dosage"
        value={form.dosage}
        onChange={handleChange}
        required
    >
        <option value="">Select</option>

        <option>½ Tablet</option>
        <option>1 Tablet</option>
        <option>2 Tablets</option>

        <option>1 Capsule</option>
        <option>2 Capsules</option>

        <option>5 mL</option>
        <option>10 mL</option>
        <option>15 mL</option>

        <option>1 Puff</option>
        <option>2 Puffs</option>

        <option>1 Drop</option>
        <option>2 Drops</option>

        <option>1 Sachet</option>

        <option>Apply Thin Layer</option>

        <option>Inject 1 mL</option>
        <option>Inject 2 mL</option>

    </select>
</div>

<div className="col-md-2 mb-3">
<label>Route</label>

<select
className="form-select"
name="route"
value={form.route}
onChange={handleChange}
required
>

<option value="">Select</option>

<option>Oral</option>
<option>Topical</option>
<option>Injection (IV)</option>
<option>Injection (IM)</option>
<option>Injection (SC)</option>
<option>Eye Drops</option>
<option>Ear Drops</option>
<option>Nasal Spray</option>
<option>Inhalation</option>
<option>Rectal</option>
<option>Vaginal</option>

</select>

</div>
<div className="col-md-2 mb-3">

    <label>Frequency</label>

    <select
        className="form-select"
        name="frequency"
        value={form.frequency}
        onChange={handleChange}
        required
    >

        <option value="">Select</option>

        <option>Once Daily</option>
        <option>Twice Daily</option>
        <option>Three Times Daily</option>
        <option>Four Times Daily</option>
        <option>Every 4 Hours</option>
        <option>Every 6 Hours</option>
        <option>Every 8 Hours</option>
        <option>Every 12 Hours</option>
        <option>Morning Only</option>
        <option>Evening Only</option>
        <option>Before Meals</option>
        <option>After Meals</option>
        <option>At Bedtime</option>
        <option>When Necessary (PRN)</option>

    </select>

</div>
                       <div className="col-md-1 mb-3">
    <label>Duration</label>
    <input
        type="number"
        min="1"
        className="form-control"
        name="duration"
        value={form.duration}
        onChange={handleChange}
        placeholder="5"
        required
    />
</div>

<div className="col-md-2 mb-3">
    <label>Unit</label>

    <select
        className="form-select"
        name="unit"
        value={form.unit}
        onChange={handleChange}
        required
    >
        <option value="Days">Days</option>
        <option value="Weeks">Weeks</option>
        <option value="Months">Months</option>
    </select>
</div>

<div className="col-md-2 mb-3">
    <label>Quantity</label>

    <input
        type="number"
        className="form-control"
        name="quantity"
        value={form.quantity}
        onChange={handleChange}
        required
    />
</div>

<div className="col-md-4 mb-3">
    <label>Instructions</label>

    <select
        className="form-select"
        name="instructions"
        value={form.instructions}
        onChange={handleChange}
        required
    >
        <option value="">Select</option>
        <option value="Take after meals.">Take after meals.</option>
        <option value="Take before meals.">Take before meals.</option>
        <option value="Take with plenty of water.">Take with plenty of water.</option>
        <option value="Complete the full dose.">Complete the full dose.</option>
        <option value="Shake well before use.">Shake well before use.</option>
        <option value="Avoid alcohol while taking this medicine.">Avoid alcohol while taking this medicine.</option>
        <option value="Do not drive after taking.">Do not drive after taking.</option>
        <option value="Apply to affected area only.">Apply to affected area only.</option>
        <option value="Use only when necessary.">Use only when necessary.</option>
        <option value="Store in a cool dry place.">Store in a cool dry place.</option>
        <option value="Keep refrigerated.">Keep refrigerated.</option>
    </select>
</div>

<div className="col-md-2 d-flex align-items-end">
    <button
        type="submit"
        className="btn btn-success w-100"
    >
        Save
    </button>

                        </div>

                    </div>

                </form>

            </div>

            <div className="card shadow">

                <div className="card-header bg-dark text-white">

                    Prescription Register

                </div>

                <div className="table-responsive">
                    <table className="table table-striped table-hover">
                        <thead className="table-dark">

    <tr>

        <th>ID</th>
        <th>Medicine</th>
        <th>Dosage</th>
        <th>Route</th>
        <th>Frequency</th>
        <th>Duration</th>
        <th>Quantity</th>
        <th>Instructions</th>
        <th>Status</th>
        <th>Actions</th>

    </tr>

</thead>

                       <tbody>

{
    prescriptions.length > 0 ? (

        prescriptions.map((p) => (

            <tr key={p.id}>

                <td>{p.id}</td>
                <td>{p.medicine_name}</td>
                <td>{p.dosage}</td>
                <td>{p.route}</td>
                <td>{p.frequency}</td>
                <td>{p.duration} {p.unit}</td>
                <td>{p.quantity}</td>
                <td>{p.instructions}</td>

                <td>

                    <span
                        className={`badge ${
                            p.status === "Dispensed"
                                ? "bg-success"
                                : "bg-warning text-dark"
                        }`}
                    >
                        {p.status}
                    </span>

                </td>

                <td>

                    {p.status === "Pending" && (

                        <button
                            className="btn btn-primary btn-sm me-2"
                            onClick={() => dispense(p.id)}
                        >
                            Dispense
                        </button>

                    )}

                    <button
                        className="btn btn-danger btn-sm"
                        onClick={() => remove(p.id)}
                    >
                        Delete
                    </button>

                </td>

            </tr>

        ))

    ) : (

        <tr>

            <td colSpan="10" className="text-center py-4">

                No prescriptions found.

            </td>

        </tr>

    )

}

</tbody>

                    </table>

                </div>

            </div>

        </div>
    </div>
    
    );

}