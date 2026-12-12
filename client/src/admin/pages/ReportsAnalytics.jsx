import { useEffect, useState } from "react";
import api from "../../services/api";

import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    LineChart,
    Line,
    CartesianGrid,
    XAxis,
    YAxis
} from "recharts";

const COLORS = [
    "#0d6efd",
    "#198754",
    "#ffc107",
    "#dc3545",
    "#6f42c1",
    "#20c997",
    "#fd7e14",
    "#0dcaf0"
];

export default function ReportsAnalytics() {

    const [analytics, setAnalytics] = useState({

        services: [],
        consultations: [],
        homeVisits: [],
        prescriptions: [],
        monthlyPatients: [],
        weekly: [],
        gender: [],
        age: []

    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        loadAnalytics();

    }, []);

    async function loadAnalytics() {

        try {

            const res = await api.get("/reports/analytics");

            setAnalytics(res.data.analytics);

        } catch (err) {

            console.log(err);

        } finally {

            setLoading(false);

        }

    }

    if (loading) {

        return (

            <div className="container-fluid p-4">

                <div className="text-center py-5">

                    <div
                        className="spinner-border text-success"
                        role="status"
                    />

                    <h5 className="mt-3">

                        Loading Analytics...

                    </h5>

                </div>

            </div>

        );

    }

    return (

        <div className="container-fluid p-4">

            <div className="mb-4">

                <h2 className="fw-bold text-success">

                    <i className="bi bi-bar-chart-line-fill me-2"></i>

                    Doctor Reports & Analytics

                </h2>

                <p className="text-muted">

                    Live statistics generated from appointments,
                    consultations, home visits and prescriptions.

                </p>

            </div>

            <div className="row">

                {/* ==========================
                    Patients By Service
                =========================== */}

                <div className="col-lg-6 mb-4">

                    <div className="card shadow h-100">

                        <div className="card-header bg-primary text-white">

                            Patients by Service

                        </div>

                        <div className="card-body">

                            <ResponsiveContainer
                                width="100%"
                                height={350}
                            >

                                <PieChart>

                                    <Pie
                                        data={analytics.services}
                                        dataKey="total"
                                        nameKey="current_service"
                                        outerRadius={120}
                                        label
                                    >

                                        {

                                            analytics.services.map((entry,index)=>(

                                                <Cell
                                                    key={index}
                                                    fill={COLORS[index % COLORS.length]}
                                                />

                                            ))

                                        }

                                    </Pie>

                                    <Tooltip />

                                    <Legend />

                                </PieChart>

                            </ResponsiveContainer>

                        </div>

                    </div>

                </div>

                {/* ==========================
                    Consultation Status
                =========================== */}

                <div className="col-lg-6 mb-4">

                    <div className="card shadow h-100">

                        <div className="card-header bg-success text-white">

                            Consultation Status

                        </div>

                        <div className="card-body">

                            <ResponsiveContainer
                                width="100%"
                                height={350}
                            >

                                <PieChart>

                                    <Pie
                                        data={analytics.consultations}
                                        dataKey="total"
                                        nameKey="status"
                                        innerRadius={70}
                                        outerRadius={120}
                                    >

                                        {

                                            analytics.consultations.map((entry,index)=>(

                                                <Cell
                                                    key={index}
                                                    fill={COLORS[index % COLORS.length]}
                                                />

                                            ))

                                        }

                                    </Pie>

                                    <Tooltip />

                                    <Legend />

                                </PieChart>

                            </ResponsiveContainer>

                        </div>

                    </div>

                </div>
                                {/* ==========================
                    Home Visit Status
                =========================== */}

                <div className="col-lg-6 mb-4">

                    <div className="card shadow h-100">

                        <div className="card-header bg-warning">

                            Home Visit Status

                        </div>

                        <div className="card-body">

                            <ResponsiveContainer
                                width="100%"
                                height={350}
                            >

                                <PieChart>

                                    <Pie
                                        data={analytics.homeVisits}
                                        dataKey="total"
                                        nameKey="status"
                                        innerRadius={70}
                                        outerRadius={120}
                                    >

                                        {

                                            analytics.homeVisits.map((entry,index)=>(

                                                <Cell
                                                    key={index}
                                                    fill={COLORS[index % COLORS.length]}
                                                />

                                            ))

                                        }

                                    </Pie>

                                    <Tooltip />

                                    <Legend />

                                </PieChart>

                            </ResponsiveContainer>

                        </div>

                    </div>

                </div>

                {/* ==========================
                    Prescription Status
                =========================== */}

                <div className="col-lg-6 mb-4">

                    <div className="card shadow h-100">

                        <div className="card-header bg-danger text-white">

                            Prescription Status

                        </div>

                        <div className="card-body">

                            <ResponsiveContainer
                                width="100%"
                                height={350}
                            >

                                <PieChart>

                                    <Pie
                                        data={analytics.prescriptions}
                                        dataKey="total"
                                        nameKey="status"
                                        outerRadius={120}
                                        label
                                    >

                                        {

                                            analytics.prescriptions.map((entry,index)=>(

                                                <Cell
                                                    key={index}
                                                    fill={COLORS[index % COLORS.length]}
                                                />

                                            ))

                                        }

                                    </Pie>

                                    <Tooltip />

                                    <Legend />

                                </PieChart>

                            </ResponsiveContainer>

                        </div>

                    </div>

                </div>

                {/* ==========================
                    Monthly Patients
                =========================== */}

                <div className="col-12 mb-4">

                    <div className="card shadow">

                        <div className="card-header bg-info text-white">

                            Monthly Patient Trend

                        </div>

                        <div className="card-body">

                            <ResponsiveContainer
                                width="100%"
                                height={350}
                            >

                                <LineChart
                                    data={analytics.monthlyPatients}
                                >

                                    <CartesianGrid strokeDasharray="3 3" />

                                    <XAxis dataKey="month" />

                                    <YAxis />

                                    <Tooltip />

                                    <Legend />

                                    <Line
                                        type="monotone"
                                        dataKey="total"
                                        stroke="#198754"
                                        strokeWidth={3}
                                        activeDot={{ r: 8 }}
                                    />

                                </LineChart>

                            </ResponsiveContainer>

                        </div>

                    </div>

                </div>
                                {/* ==========================
                    Weekly Clinical Activities
                =========================== */}

                <div className="col-lg-6 mb-4">

                    <div className="card shadow h-100">

                        <div className="card-header bg-secondary text-white">

                            Weekly Clinical Activities

                        </div>

                        <div className="card-body">

                            <ResponsiveContainer
                                width="100%"
                                height={350}
                            >

                                <BarChart
                                    data={analytics.weekly}
                                >

                                    <CartesianGrid strokeDasharray="3 3" />

                                    <XAxis dataKey="day" />

                                    <YAxis />

                                    <Tooltip />

                                    <Legend />

                                    <Bar
                                        dataKey="appointments"
                                        fill="#0d6efd"
                                        name="Appointments"
                                    />

                                    <Bar
                                        dataKey="consultations"
                                        fill="#198754"
                                        name="Consultations"
                                    />

                                    <Bar
                                        dataKey="home_visits"
                                        fill="#ffc107"
                                        name="Home Visits"
                                    />

                                </BarChart>

                            </ResponsiveContainer>

                        </div>

                    </div>

                </div>

                {/* ==========================
                    Gender Distribution
                =========================== */}

                <div className="col-lg-6 mb-4">

                    <div className="card shadow h-100">

                        <div className="card-header bg-dark text-white">

                            Gender Distribution

                        </div>

                        <div className="card-body">

                            <ResponsiveContainer
                                width="100%"
                                height={350}
                            >

                                <PieChart>

                                    <Pie
                                        data={analytics.gender}
                                        dataKey="total"
                                        nameKey="gender"
                                        outerRadius={120}
                                        label
                                    >

                                        {

                                            analytics.gender.map((entry,index)=>(

                                                <Cell
                                                    key={index}
                                                    fill={COLORS[index % COLORS.length]}
                                                />

                                            ))

                                        }

                                    </Pie>

                                    <Tooltip />

                                    <Legend />

                                </PieChart>

                            </ResponsiveContainer>

                        </div>

                    </div>

                </div>

                {/* ==========================
                    Age Distribution
                =========================== */}

                <div className="col-12 mb-4">

                    <div className="card shadow">

                        <div className="card-header bg-primary text-white">

                            Patient Age Distribution

                        </div>

                        <div className="card-body">

                            <ResponsiveContainer
                                width="100%"
                                height={350}
                            >

                                <BarChart
                                    data={analytics.age}
                                >

                                    <CartesianGrid strokeDasharray="3 3" />

                                    <XAxis dataKey="age_group" />

                                    <YAxis />

                                    <Tooltip />

                                    <Legend />

                                    <Bar
                                        dataKey="total"
                                        fill="#198754"
                                        radius={[6,6,0,0]}
                                    />

                                </BarChart>

                            </ResponsiveContainer>

                        </div>

                    </div>

                </div>
                            </div>

        </div>

    );

}