import { Link } from "react-router-dom";

export default function DoctorDashboard() {
    return (
        <div className="container-fluid py-4">

            {/* Page Header */}
           <div className="d-flex justify-content-between align-items-center mb-4">

    <div>
        <h2 className="fw-bold text-primary">
            <i className="bi bi-heart-pulse-fill me-2"></i>
            Doctor Dashboard
        </h2>

        <p className="text-muted">
            Manage appointments, consultations and home visits.
        </p>
    </div>

    <div>

   <Link
    to="/admin/new-appointment"
>
    <i className="bi bi-plus-circle me-2"></i>
    New Appointment
</Link>

    </div>

</div>

            {/* Statistics */}
            <div className="row g-4">

                <div className="col-md-6 col-xl-3">
                    <div className="card shadow border-0">
                        <div className="card-body text-center">
                            <h6 className="text-muted">Today's Appointments</h6>
                            <h2 className="fw-bold text-primary">0</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-6 col-xl-3">
                    <div className="card shadow border-0">
                        <div className="card-body text-center">
                            <h6 className="text-muted">Waiting Patients</h6>
                            <h2 className="fw-bold text-warning">0</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-6 col-xl-3">
                    <div className="card shadow border-0">
                        <div className="card-body text-center">
                            <h6 className="text-muted">Completed Today</h6>
                            <h2 className="fw-bold text-success">0</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-6 col-xl-3">
                    <div className="card shadow border-0">
                        <div className="card-body text-center">
                            <h6 className="text-muted">Home Visits</h6>
                            <h2 className="fw-bold text-danger">0</h2>
                        </div>
                    </div>
                </div>

            </div>

            {/* Quick Actions */}
            <div className="card shadow border-0 mt-5">

                <div className="card-header bg-primary text-white">
                    <h5 className="mb-0">
                        Quick Actions
                    </h5>
                </div>

                <div className="card-body">

                    <div className="row g-4">

                        <div className="col-md-4">
                            <Link
                                to="/admin/appointments"
                                className="text-decoration-none"
                            >
                                <div className="card border-primary h-100">
                                    <div className="card-body text-center">
                                        <i className="bi bi-calendar-check display-5 text-primary"></i>
                                        <h5 className="mt-3">
                                            Appointments
                                        </h5>
                                        <p className="text-muted">
                                            View and manage patient appointments.
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        </div>

                        <div className="col-md-4">
                        <Link
    to="/admin/consultations"
    className="text-decoration-none"
>
    <div className="card border-success h-100 shadow-sm">

        <div className="card-body text-center">

            <i className="bi bi-clipboard2-pulse display-5 text-success"></i>

            <h5 className="mt-3 fw-bold">
                Consultations
            </h5>

            <p className="text-muted">
                View and manage all patient consultations.
            </p>

        </div>

    </div>
</Link>
                        </div>

                        <div className="col-md-4">
                          <Link
    to="/admin/home-visits"
    className="text-decoration-none"
>
    <div className="card border-info h-100 shadow-sm">

        <div className="card-body text-center">

            <i className="bi bi-house-heart display-4 text-info"></i>

            <h5 className="mt-3 fw-bold">

                Home Visits

            </h5>

            <p className="text-muted">

                Schedule and manage doctor home visits.

            </p>

        </div>

    </div>
</Link>
                        </div>

                        <div className="col-md-4">
                            <Link
                                to="/admin/prescriptions"
                                className="text-decoration-none"
                            >
                                <div className="card border-info h-100">
                                    <div className="card-body text-center">
                                        <i className="bi bi-capsule-pill display-5 text-info"></i>
                                        <h5 className="mt-3">
                                            Prescriptions
                                        </h5>
                                        <p className="text-muted">
                                            Create and review patient prescriptions.
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        </div>

                        <div className="col-md-4">
                            <Link
                                to="/admin/patients"
                                className="text-decoration-none"
                            >
                                <div className="card border-warning h-100">
                                    <div className="card-body text-center">
                                        <i className="bi bi-people-fill display-5 text-warning"></i>
                                        <h5 className="mt-3">
                                            Patients
                                        </h5>
                                        <p className="text-muted">
                                            Search and manage patient records.
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        </div>

                       <div className="col-md-4">

    <Link
        to="/admin/reports-analytics"
        className="text-decoration-none"
    >

        <div className="card border-primary h-100 shadow-sm">

            <div className="card-body text-center">

                <i className="bi bi-bar-chart-fill display-4 text-primary"></i>

                <h5 className="mt-3">

                    Reports

                </h5>

                <p className="text-muted">

                    View business reports and analytics.

                </p>

            </div>

        </div>

    </Link>

</div>

                    </div>

                </div>

            </div>

        </div>
    );
}