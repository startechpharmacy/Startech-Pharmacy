import { useEffect, useMemo, useState } from "react";
import api from "../../services/api";

const STORAGE_KEY = "pharmacy_sales_history";

export default function Sales() {
    const [medicines, setMedicines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [phone, setPhone] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("CASH");
    const [mpesaCode, setMpesaCode] = useState("");
    const [notes, setNotes] = useState("");
    const [selectedMedicineId, setSelectedMedicineId] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [salesHistory, setSalesHistory] = useState([]);
    const [summaryDate, setSummaryDate] = useState(new Date().toISOString().slice(0, 10));

    useEffect(() => {
        loadMedicines();
        loadSalesHistory();
    }, []);

    async function loadMedicines() {
        try {
            const res = await api.get("/medicines");
            setMedicines(res.data.medicines || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    async function loadSalesHistory(date = summaryDate) {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                setSalesHistory(JSON.parse(saved));
            }

            const response = await api.get("/sales", { params: { date } });
            const fetchedSales = response.data.sales || [];
            const merged = [...fetchedSales, ...JSON.parse(saved || "[]")].filter((sale, index, arr) => {
                const key = `${sale.id || sale.createdAt}-${sale.customerName || ""}-${sale.total_amount || sale.total || 0}`;
                return arr.findIndex((item) => `${item.id || item.createdAt}-${item.customerName || ""}-${item.total_amount || item.total || 0}` === key) === index;
            });
            setSalesHistory(merged);
        } catch (err) {
            console.error(err);
        }
    }

    const selectedMedicine = useMemo(() => {
        return medicines.find((item) => String(item.id) === String(selectedMedicineId)) || null;
    }, [medicines, selectedMedicineId]);

    const filteredMedicines = useMemo(() => {
        const term = search.toLowerCase();

        return medicines.filter((medicine) => {
            const name = medicine.medicine_name?.toLowerCase() || "";
            const generic = medicine.generic_name?.toLowerCase() || "";
            const barcode = String(medicine.barcode || "").toLowerCase();

            return name.includes(term) || generic.includes(term) || barcode.includes(term);
        });
    }, [medicines, search]);

    const totals = useMemo(() => {
        const filtered = salesHistory.filter((sale) => {
            const saleDate = sale.created_at || sale.createdAt || "";
            return !summaryDate || saleDate.slice(0, 10) === summaryDate;
        });

        const totalCash = filtered
            .filter((sale) => String(sale.payment_method || sale.paymentMethod || "").toUpperCase() === "CASH")
            .reduce((sum, sale) => sum + Number(sale.total_amount || sale.total || 0), 0);

        const totalMpesa = filtered
            .filter((sale) => String(sale.payment_method || sale.paymentMethod || "").toUpperCase() === "MPESA")
            .reduce((sum, sale) => sum + Number(sale.total_amount || sale.total || 0), 0);

        return {
            totalCash,
            totalMpesa,
            totalSales: filtered.reduce((sum, sale) => sum + Number(sale.total_amount || sale.total || 0), 0),
            records: filtered,
        };
    }, [salesHistory, summaryDate]);

    async function handleCheckout() {
        if (!selectedMedicine) {
            alert("Please select a medicine first.");
            return;
        }

        const qty = Number(quantity || 0);
        if (!Number.isFinite(qty) || qty <= 0) {
            alert("Please enter a valid quantity.");
            return;
        }

        if (qty > Number(selectedMedicine.stock_quantity || 0)) {
            alert("Requested quantity exceeds available stock.");
            return;
        }

        if (paymentMethod === "MPESA" && !mpesaCode.trim()) {
            alert("Please enter the M-Pesa code.");
            return;
        }

        try {
            const payload = {
                customerName: customerName || "Walk-in Customer",
                phone: phone || null,
                paymentMethod,
                mpesaCode: paymentMethod === "MPESA" ? mpesaCode : null,
                notes,
                totalAmount: qty * Number(selectedMedicine.selling_price || 0),
                items: [
                    {
                        medicineId: selectedMedicine.id,
                        medicineName: selectedMedicine.medicine_name,
                        quantity: qty,
                        price: Number(selectedMedicine.selling_price || 0),
                    },
                ],
            };

            await api.post("/sales", payload);

            const saleRecord = {
                id: Date.now(),
                customerName: payload.customerName,
                createdAt: new Date().toISOString(),
                total: payload.totalAmount,
            };

            const updatedHistory = [
                {
                    ...saleRecord,
                    payment_method: payload.paymentMethod,
                    mpesa_code: payload.mpesaCode,
                    total_amount: payload.totalAmount,
                    created_at: new Date().toISOString(),
                },
                ...salesHistory,
            ];
            setSalesHistory(updatedHistory);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));

            setCustomerName("");
            setPhone("");
            setPaymentMethod("CASH");
            setMpesaCode("");
            setNotes("");
            setSelectedMedicineId("");
            setQuantity(1);

            await loadMedicines();
            alert("Sale completed successfully.");
        } catch (err) {
            alert(err.response?.data?.message || "Sale failed. Please try again.");
        }
    }

    return (
        <div className="container-fluid py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold">Sales Point</h2>
                    <p className="text-muted">Select a medicine, enter the quantity, choose payment and save the customer sale.</p>
                </div>
            </div>

            <div className="row g-4">
                <div className="col-12">
                    <div className="card shadow border-0 mb-4">
                        <div className="card-body">
                            <div className="row g-3 align-items-end">
                                <div className="col-md-4">
                                    <label className="form-label">Filter Sales By Date</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        value={summaryDate}
                                        onChange={(e) => {
                                            setSummaryDate(e.target.value);
                                            loadSalesHistory(e.target.value);
                                        }}
                                    />
                                </div>
                                <div className="col-md-8">
                                    <div className="row g-3">
                                        <div className="col-md-4">
                                            <div className="border rounded p-3 bg-success text-white">
                                                <div className="small">Total Cash</div>
                                                <div className="fw-bold">Ksh {totals.totalCash.toFixed(2)}</div>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="border rounded p-3 bg-info text-white">
                                                <div className="small">Total M-Pesa</div>
                                                <div className="fw-bold">Ksh {totals.totalMpesa.toFixed(2)}</div>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="border rounded p-3 bg-primary text-white">
                                                <div className="small">All Sales</div>
                                                <div className="fw-bold">Ksh {totals.totalSales.toFixed(2)}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-lg-7">
                    <div className="card shadow border-0 mb-4">
                        <div className="card-body">
                            <label className="form-label">Search Medicines</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search by name, generic name or barcode"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="row g-3">
                        {loading ? (
                            <div className="col-12"><div className="alert alert-info">Loading medicines...</div></div>
                        ) : filteredMedicines.length > 0 ? (
                            filteredMedicines.map((medicine) => (
                                <div className="col-md-6" key={medicine.id}>
                                    <div className={`card h-100 shadow-sm border-0 ${String(selectedMedicineId) === String(medicine.id) ? "border-primary" : ""}`}>
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between align-items-start mb-2">
                                                <div>
                                                    <h6 className="fw-bold mb-1">{medicine.medicine_name}</h6>
                                                    <small className="text-muted">{medicine.generic_name}</small>
                                                </div>
                                                <span className={`badge ${Number(medicine.stock_quantity) > 0 ? "bg-success" : "bg-danger"}`}>
                                                    {Number(medicine.stock_quantity) > 0 ? "In Stock" : "Out"}
                                                </span>
                                            </div>
                                            <div className="small text-muted mb-2">Barcode: {medicine.barcode || "-"}</div>
                                            <div className="mb-3">
                                                <div>Stock: <strong>{medicine.stock_quantity}</strong></div>
                                                <div>Unit Price: <strong>Ksh {medicine.selling_price}</strong></div>
                                            </div>
                                            <button className="btn btn-outline-primary w-100" onClick={() => setSelectedMedicineId(medicine.id)}>
                                                Select Medicine
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-12"><div className="alert alert-warning">No medicines match your search.</div></div>
                        )}
                    </div>
                </div>

                <div className="col-lg-5">
                    <div className="card shadow border-0">
                        <div className="card-header bg-primary text-white">
                            <h5 className="mb-0">Sale Checkout</h5>
                        </div>
                        <div className="card-body">
                            <div className="mb-3">
                                <label className="form-label">Selected Medicine</label>
                                <input className="form-control" value={selectedMedicine?.medicine_name || ""} disabled />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Quantity Needed</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    min="1"
                                    max={selectedMedicine?.stock_quantity || 999}
                                    value={quantity}
                                    onChange={(e) => setQuantity(e.target.value)}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Customer Name</label>
                                <input className="form-control" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Walk-in customer" />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Phone</label>
                                <input className="form-control" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Optional" />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Payment Method</label>
                                <select className="form-select" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                                    <option value="CASH">Cash</option>
                                    <option value="MPESA">M-Pesa</option>
                                </select>
                            </div>

                            {paymentMethod === "MPESA" && (
                                <div className="mb-3">
                                    <label className="form-label">M-Pesa Code</label>
                                    <input className="form-control" value={mpesaCode} onChange={(e) => setMpesaCode(e.target.value)} placeholder="Enter transaction code" />
                                </div>
                            )}

                            <div className="mb-3">
                                <label className="form-label">Notes</label>
                                <textarea className="form-control" rows="3" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Optional note" />
                            </div>

                            <div className="border rounded p-3 mb-3">
                                <div className="d-flex justify-content-between">
                                    <span>Subtotal</span>
                                    <strong>Ksh {selectedMedicine ? Number(quantity || 0) * Number(selectedMedicine.selling_price || 0) : 0}</strong>
                                </div>
                            </div>

                            <button className="btn btn-success w-100" onClick={handleCheckout}>
                                Save Sale
                            </button>
                        </div>
                    </div>

                    <div className="card shadow border-0 mt-4">
                        <div className="card-header bg-secondary text-white">
                            <h6 className="mb-0">Sales for {summaryDate || "All dates"}</h6>
                        </div>
                        <div className="card-body">
                            {totals.records.length === 0 ? (
                                <div className="text-muted small">No sales for this date.</div>
                            ) : (
                                <div className="d-grid gap-2">
                                    {totals.records.map((sale) => {
                                        const paymentMethod = String(sale.payment_method || sale.paymentMethod || "CASH").toUpperCase();
                                        return (
                                            <div key={sale.id || sale.createdAt} className="border rounded p-3">
                                                <div className="d-flex justify-content-between align-items-start">
                                                    <div>
                                                        <div className="fw-bold">{sale.customer_name || sale.customerName || "Walk-in Customer"}</div>
                                                        <div className="small text-muted">{new Date(sale.created_at || sale.createdAt).toLocaleString()}</div>
                                                    </div>
                                                    <span className={`badge ${paymentMethod === "MPESA" ? "bg-info" : "bg-success"}`}>
                                                        {paymentMethod}
                                                    </span>
                                                </div>
                                                <div className="small mt-2">Amount: Ksh {Number(sale.total_amount || sale.total || 0).toFixed(2)}</div>
                                                {paymentMethod === "MPESA" && (
                                                    <div className="small text-muted">Code: {sale.mpesa_code || sale.mpesaCode || "-"}</div>
                                                )}
                                                {sale.notes && <div className="small text-muted">Note: {sale.notes}</div>}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}