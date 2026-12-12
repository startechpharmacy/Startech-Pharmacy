import {
    FaPhoneAlt,
    FaEnvelope,
    FaGlobe,
    FaCheckCircle
} from "react-icons/fa";

export default function Contact() {

    return (

        <div className="container py-5">

            <div className="row justify-content-center">

                <div className="col-lg-9">

                    <div className="card shadow-lg border-0">

                        <div
                            className="card-header text-white text-center py-4"
                            style={{
                                background:
                                    "linear-gradient(90deg,#0d6efd,#003b8b)"
                            }}
                        >

                            <h2 className="fw-bold mb-2">

                                StarTech Pharmacy System

                            </h2>

                            <p className="mb-0">

                                Get Started Today

                            </p>

                        </div>

                        <div className="card-body p-5">

                            <div className="text-center mb-5">

                                <h3 className="fw-bold">

                                    Need a Demo or Full System?

                                </h3>

                                <p className="text-muted fs-5">

                                    We provide both a FREE Demo version for testing
                                    and a Full Licensed Version for pharmacies,
                                    hospitals, clinics and medical stores.

                                </p>

                            </div>

                            <div className="row">

                                <div className="col-md-6 mb-4">

                                    <div className="border rounded p-4 h-100">

                                        <h4 className="text-primary fw-bold">

                                            Demo Version

                                        </h4>

                                        <hr />

                                        <p>

                                            <FaCheckCircle className="text-success me-2" />

                                            Explore all major features.

                                        </p>

                                        <p>

                                            <FaCheckCircle className="text-success me-2" />

                                            No installation charges.

                                        </p>

                                        <p>

                                            <FaCheckCircle className="text-success me-2" />

                                            Perfect for evaluation before purchase.

                                        </p>

                                    </div>

                                </div>

                                <div className="col-md-6 mb-4">

                                    <div className="border rounded p-4 h-100">

                                        <h4 className="text-primary fw-bold">

                                            Full Licensed Version

                                        </h4>

                                        <hr />

                                        <p>

                                            <FaCheckCircle className="text-success me-2" />

                                            Unlimited usage.

                                        </p>

                                        <p>

                                            <FaCheckCircle className="text-success me-2" />

                                            M-Pesa Integration.

                                        </p>

                                        <p>

                                            <FaCheckCircle className="text-success me-2" />

                                            Lifetime updates & support.

                                        </p>

                                    </div>

                                </div>

                            </div>

                            <div className="alert alert-primary mt-4">

                                <h5 className="fw-bold mb-3">

                                    Contact StarTech Media

                                </h5>

                                <p className="mb-2">

                                    <FaPhoneAlt className="me-2 text-primary" />

                                    <strong>Phone:</strong> 0752952344

                                </p>

                                <p className="mb-2">

                                    <FaEnvelope className="me-2 text-danger" />

                                    <strong>Email:</strong>{" "}
                                    startechmediad@gmail.com

                                </p>

                                <p className="mb-0">

                                    <FaGlobe className="me-2 text-success" />

                                    <strong>Company:</strong> StarTech Media

                                </p>

                            </div>

                            <div className="text-center mt-5">

                                <button
                                    className="btn btn-primary btn-lg px-5"
                                    onClick={() =>
                                        window.open(
                                            "https://wa.me/254752952344",
                                            "_blank"
                                        )
                                    }
                                >

                                    Contact via WhatsApp

                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}