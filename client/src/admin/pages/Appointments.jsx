import { useEffect, useState } from "react";
import { getAppointments } from "../../services/appointmentService";

export default function Appointments() {

    const [appointments, setAppointments] = useState([]);

    useEffect(() => {

        loadAppointments();

    }, []);

    async function loadAppointments() {

        const res = await getAppointments();

        setAppointments(res.data.appointments);

    }

    return (

        <div className="container-fluid">

            <div className="d-flex justify-content-between mb-4">

                <h3>

                    Appointments

                </h3>
            </div>

            <table className="table table-bordered">

                <thead>

                    <tr>

                        <th>No</th>

                        <th>Patient</th>

                        <th>Phone</th>

                        <th>Service</th>

                        <th>Date</th>

                        <th>Time</th>

                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        appointments.map(item => (

                            <tr key={item.id}>

                                <td>{item.appointment_no}</td>

                                <td>{item.patient_name}</td>

                                <td>{item.phone}</td>

                                <td>{item.service_type}</td>

                                <td>{item.appointment_date}</td>

                                <td>{item.appointment_time}</td>

                                <td>{item.status}</td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}