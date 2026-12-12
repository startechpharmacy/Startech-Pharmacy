import {
    FaCapsules,
    FaChartLine,
    FaShieldAlt,
    FaHospital,
    FaBoxes,
    FaClipboardCheck,
    FaTruck,
    FaArrowRight
} from "react-icons/fa";

export default function Home() {

    return (

        <>

            {/* HERO SECTION */}

            <section
                className="text-white"
                style={{
                    background:
                        "linear-gradient(135deg,#0d6efd,#003b8b)"
                }}
            >

                <div className="container py-5">

                    <div className="row align-items-center">

                        <div className="col-lg-6">

                            <img
                                src="/images/logo.png"
                                alt="StarTech Pharmacy"
                                style={{
                                    width: "120px"
                                }}
                                className="mb-4"
                            />

                            <h1
                                className="display-4 fw-bold"
                            >

                                StarTech Pharmacy Management System

                            </h1>

                            <p
                                className="lead mt-4"
                            >

                                A complete Pharmacy Management Solution
                                developed by StarTech Media to simplify
                                medicine inventory, sales, supplier
                                management, reporting, stock monitoring
                                and business performance.

                            </p>

                        </div>

                        <div className="col-lg-6">

                            <img
                                src="/images/hero.png"
                                className="img-fluid rounded-4 shadow-lg"
                                alt="Hero"
                            />

                        </div>

                    </div>

                </div>

            </section>

            {/* ABOUT */}

            <section className="container py-5">

                <div className="row align-items-center">

                    <div className="col-lg-6">

                        <img
                            src="/images/pharmacy.jpg"
                            className="img-fluid rounded-4 shadow"
                            alt=""
                        />

                    </div>

                    <div className="col-lg-6">

                        <h2
                            className="fw-bold mb-4"
                        >

                            About StarTech Pharmacy

                        </h2>

                        <p
                            className="text-muted"
                        >

                            StarTech Pharmacy Management System is
                            designed to help pharmacies, hospitals,
                            clinics and medical stores automate
                            daily operations efficiently.

                        </p>

                        <p
                            className="text-muted"
                        >

                            From inventory management to sales,
                            supplier records, expenses,
                            expiry tracking and business reports,
                            everything is available from one
                            secure dashboard.

                        </p>

                        <p
                            className="text-muted"
                        >

                            Accessible anywhere, secure,
                            reliable and easy to use.

                        </p>

                    </div>

                </div>

            </section>

            {/* FEATURES */}

            <section
                className="py-5"
                style={{
                    background:"#f8f9fa"
                }}
            >

                <div className="container">

                    <div className="text-center mb-5">

                        <h2 className="fw-bold">

                            Why Choose Our System

                        </h2>

                        <p className="text-muted">

                            Everything you need to manage a modern pharmacy.

                        </p>

                    </div>

                    <div className="row g-4">

                        <div className="col-lg-3">

                            <div className="card border-0 shadow h-100">

                                <div className="card-body text-center">

                                    <FaCapsules
                                        size={50}
                                        className="text-primary mb-3"
                                    />

                                    <h5>

                                        Medicine Inventory

                                    </h5>

                                    <p>

                                        Track medicines,
                                        expiry dates,
                                        formulations,
                                        strengths and stock.

                                    </p>

                                </div>

                            </div>

                        </div>

                        <div className="col-lg-3">

                            <div className="card border-0 shadow h-100">

                                <div className="card-body text-center">

                                    <FaChartLine
                                        size={50}
                                        className="text-success mb-3"
                                    />

                                    <h5>

                                        Smart Reports

                                    </h5>

                                    <p>

                                        Daily, weekly,
                                        monthly and yearly
                                        financial reports.

                                    </p>

                                </div>

                            </div>

                        </div>

                        <div className="col-lg-3">

                            <div className="card border-0 shadow h-100">

                                <div className="card-body text-center">

                                    <FaShieldAlt
                                        size={50}
                                        className="text-danger mb-3"
                                    />

                                    <h5>

                                        Secure Access

                                    </h5>

                                    <p>

                                        Role-based access,
                                        encrypted login
                                        and secure backups.

                                    </p>

                                </div>

                            </div>

                        </div>

                        <div className="col-lg-3">

                            <div className="card border-0 shadow h-100">

                                <div className="card-body text-center">

                                    <FaHospital
                                        size={50}
                                        className="text-warning mb-3"
                                    />

                                    <h5>

                                        Multi-Branch Ready

                                    </h5>

                                    <p>

                                        Suitable for
                                        pharmacies,
                                        hospitals and
                                        healthcare facilities.

                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* SERVICES */}

            <section className="container py-5">

                <div className="row align-items-center">

                    <div className="col-lg-6">

                        <img
                            src="/images/dashboard.jpg"
                            className="img-fluid rounded-4 shadow"
                            alt=""
                        />

                    </div>

                    <div className="col-lg-6">

                        <h2 className="fw-bold mb-4">

                            Complete Pharmacy Solution

                        </h2>

                        <div className="mb-3">

                            <FaBoxes className="text-primary me-2"/>

                            Inventory Management

                        </div>

                        <div className="mb-3">

                            <FaClipboardCheck className="text-success me-2"/>

                            Sales & Reports

                        </div>

                        <div className="mb-3">

                            <FaTruck className="text-warning me-2"/>

                            Supplier Management

                        </div>

                        <div className="mb-3">

                            <FaChartLine className="text-info me-2"/>

                            Business Analytics

                        </div>

                        <div className="mb-3">

                            <FaShieldAlt className="text-danger me-2"/>

                            User Permissions

                        </div>

                    </div>

                </div>

            </section>

            {/* IMAGE SHOWCASE */}

            <section
                className="py-5"
                style={{
                    background:"#eef5ff"
                }}
            >

                <div className="container">

                    <div className="text-center mb-5">

                        <h2 className="fw-bold">

                            Designed for Modern Healthcare

                        </h2>

                    </div>

                    <div className="row">

                        <div className="col-md-4 mb-4">

                            <img
                                src="/images/medicines.png"
                                className="img-fluid rounded-4 shadow"
                                alt=""
                            />
                            
                        </div>

                        <div className="col-md-4 mb-4">

                            <img
                                src="/images/supplies.png"
                                className="img-fluid rounded-4 shadow"
                                alt=""
                            />

                        </div>

                        <div className="col-md-4 mb-4">

                            <img
                                src="/images/dashboard.png"
                                className="img-fluid rounded-4 shadow"
                                alt=""
                            />

                        </div>

                    </div>

                </div>

            </section>

            {/* CTA */}

            <section
                className="text-white text-center py-5"
                style={{
                    background:
                        "linear-gradient(90deg,#003b8b,#0d6efd)"
                }}
            >

                

                    <h2 className="fw-bold mt-4">

                        Ready to Transform Your Pharmacy?

                    </h2>

                    <p className="lead">

                        Experience a smarter way to manage medicines,
                        sales, suppliers, expenses and reports.

                    </p>

              
            </section>

        </>

    );

}