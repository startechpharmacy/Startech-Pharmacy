import { useState } from "react";
import api from "../../services/api";

export default function UploadExcel() {

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    async function handleUpload(e) {

        e.preventDefault();

        if (!file) {
            alert("Please select an Excel file.");
            return;
        }

        try {

            setLoading(true);
            setMessage("");

            const formData = new FormData();
            formData.append("file", file);

            const res = await api.post(
                "/inventory/upload",
                formData
            );

            const stats = res.data.summary || res.data;

            setMessage(`
Import Completed Successfully

Inserted Medicines : ${stats.inserted ?? 0}

Updated Medicines : ${stats.updated ?? 0}

New Categories : ${stats.newCategories ?? 0}

New Suppliers : ${stats.newSuppliers ?? 0}

Failed Rows : ${stats.failed ?? 0}

Total Rows : ${stats.totalRows ?? 0}
`);
        } catch (err) {

            console.error(err);

            setMessage(
                err.response?.data?.message ||
                "Upload failed."
            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="container-fluid py-4">

            <div className="card shadow-lg border-0">

                <div
                    className="card-header text-white"
                    style={{
                        background: "#0d6efd"
                    }}
                >

                    <div className="d-flex justify-content-between align-items-center">

                        <div>

                            <h3 className="mb-1">
                                📦 Import Medicines
                            </h3>

                            <small>
                                Upload your pharmacy inventory Excel file
                            </small>

                        </div>

                        <a
                            href="/templates/medicines_template.xlsx"
                            download
                            className="btn btn-light"
                        >
                            📥 Download Template
                        </a>

                    </div>

                </div>

                <div className="card-body">

                    <div className="alert alert-primary">

                        <h5>Instructions</h5>

                        <ul className="mb-0">

                            <li>Download the Excel template.</li>

                            <li>Fill all medicine details.</li>

                            <li>Do not rename the column headers.</li>

                            <li>Save as .xlsx.</li>

                            <li>Upload the completed file.</li>

                        </ul>

                    </div>

                    <form onSubmit={handleUpload}>

                        <div
                            className="border rounded p-5 text-center mb-4"
                            style={{
                                borderStyle: "dashed",
                                background: "#f8fbff"
                            }}
                        >

                            <h4 className="mb-3">

                                📂 Choose Excel File

                            </h4>

                            <input
                                type="file"
                                accept=".xlsx,.xls"
                                className="form-control"
                                onChange={(e) =>
                                    setFile(
                                        e.target.files[0]
                                    )
                                }
                            />

                            {

                                file &&

                                <div className="mt-3">

                                    <strong>

                                        Selected File

                                    </strong>

                                    <br />

                                    {file.name}

                                </div>

                            }

                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-100"
                            disabled={loading}
                        >

                            {

                                loading

                                    ?

                                    "Uploading..."

                                    :

                                    "⬆ Import Medicines"

                            }

                        </button>

                    </form>

                  {
    message &&

    <div className="alert alert-success mt-4">

        <h5>Import Result</h5>

        <pre
            style={{
                margin: 0,
                whiteSpace: "pre-wrap",
                fontFamily: "inherit"
            }}
        >
            {message}
        </pre>

    </div>

}

                </div>

            </div>

        </div>

    );

}