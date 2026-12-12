import { useEffect, useMemo, useState } from "react";
import api from "../../services/api";

const pages=[

"Dashboard",

"Sales",

"Medicines",

"Inventory",

"Upload Excel",

"Categories",

"Suppliers",

"Customers",

"Expenses",

"Reports",

"Users",

"Stock History",

"Admin Management",

"Settings"

];

const EMPTY_FORM = {
    customer_name: "",
    contact_person: "",
    phone: "",
    email: "",
    address: "",
    website_url: "",
    customer_type: "CLIENT",
    credit_terms: "",
    pages: [],
    payment_plan: "FULL",
    deposit_amount: "",
    monthly_fee: "2000",
    maintenance_fee: "500",
    total_amount: "15000",
    contract_period_months: "12",
    start_date: "",
    next_payment_date: "",
    end_date: "",
    paid_amount: "",
    paid_date: "",
    end_month_pay_date: "",
    status: "ACTIVE",
    notes: ""
};

export default function Customers() {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [form, setForm] = useState(EMPTY_FORM);
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [permissions, setPermissions] = useState([]);
    const [notifications, setNotifications] = useState({ expiredSubscriptions: 0 });

    useEffect(() => {
        loadCustomers();
        loadCustomerNotifications();
    }, []);

    async function loadCustomers() {
        try {
            const response = await api.get("/customers");
            setCustomers(response.data.customers || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    async function loadCustomerNotifications() {
        try {
            const response = await api.get("/customers/notifications");
            setNotifications(response.data || { expiredSubscriptions: 0 });
        } catch (error) {
            console.error(error);
        }
    }

    function resetForm() {
        setForm(EMPTY_FORM);
        setSelectedCustomer(null);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const payload = {
                ...form,
                pages: form.pages,
                deposit_amount: Number(form.deposit_amount || 0),
                monthly_fee: Number(form.monthly_fee || 2000),
                maintenance_fee: Number(form.maintenance_fee || 500),
                total_amount: Number(form.total_amount || 15000),
                contract_period_months: Number(form.contract_period_months || 12),
                paid_amount: Number(form.paid_amount || 0),
                paid_date: form.paid_date || null,
                end_month_pay_date: form.end_month_pay_date || null
            };

            if (selectedCustomer?.id) {
                await api.put(`/customers/${selectedCustomer.id}`, payload);
            } else {
                await api.post("/customers", payload);
            }

            await loadCustomers();
            resetForm();
            alert("Client saved successfully.");
        } catch (error) {
            alert(error.response?.data?.message || "Failed to save client.");
        }
    }

    function startEdit(customer) {
        setSelectedCustomer(customer);
        setForm({
            ...EMPTY_FORM,
            customer_name: customer.customer_name || "",
            contact_person: customer.contact_person || "",
            phone: customer.phone || "",
            email: customer.email || "",
            address: customer.address || "",
            website_url: customer.website_url || "",
            customer_type: customer.customer_type || "CLIENT",
            credit_terms: customer.credit_terms || "",
            pages: Array.isArray(customer.pages) ? customer.pages : (customer.pages ? String(customer.pages).split(",").filter(Boolean) : []),
            payment_plan: customer.payment_plan || "FULL",
            deposit_amount: customer.deposit_amount ?? "",
            monthly_fee: customer.monthly_fee ?? "2000",
            maintenance_fee: customer.maintenance_fee ?? "500",
            total_amount: customer.total_amount ?? "15000",
            contract_period_months: customer.contract_period_months ?? "12",
            start_date: customer.start_date ? customer.start_date.slice(0, 10) : "",
            next_payment_date: customer.next_payment_date ? customer.next_payment_date.slice(0, 10) : "",
            end_date: customer.end_date ? customer.end_date.slice(0, 10) : "",
            paid_amount: customer.paid_amount ?? "",
            paid_date: customer.paid_date ? customer.paid_date.slice(0, 10) : "",
            end_month_pay_date: customer.end_month_pay_date ? customer.end_month_pay_date.slice(0, 10) : "",
            status: customer.status || "ACTIVE",
            notes: customer.notes || ""
        });
    }

    async function handleDelete(id) {
        if (!window.confirm("Delete this client record?")) return;
        try {
            await api.delete(`/customers/${id}`);
            await loadCustomers();
            await loadCustomerNotifications();
            alert("Client deleted successfully.");
        } catch (error) {
            alert(error.response?.data?.message || "Failed to delete client.");
        }
    }

    function togglePage(page) {
        setForm((prev) => ({
            ...prev,
            pages: prev.pages.includes(page)
                ? prev.pages.filter((item) => item !== page)
                : [...prev.pages, page]
        }));
    }

    function getSubscriptionStatus(customer) {
        if (customer.payment_plan !== "SUBSCRIPTION") {
            return "Full payment package";
        }

        if (!customer.next_payment_date) {
            return "No renewal date set";
        }

        const today = new Date();
        const nextPayment = new Date(customer.next_payment_date);
        const diffDays = Math.ceil((nextPayment - today) / 86400000);

        if (customer.status === "SUSPENDED") {
            return "Suspended — renew to continue using the website";
        }

        if (diffDays < 0) {
            return "Overdue — subscription expired";
        }

        if (diffDays <= 5) {
            return `Due in ${diffDays} days`;
        }

        if (diffDays <= 15) {
            return "Reminder soon";
        }

        return "Current";
    }

    function getReminderMessage(customer) {
        if (customer.payment_plan !== "SUBSCRIPTION") {
            return "Full payment package. No monthly reminder required.";
        }

        const status = getSubscriptionStatus(customer);
        if (status.includes("Suspended") || status.includes("Overdue")) {
            return "Subscription expired. The client must subscribe again to continue using the website.";
        }

        if (status.includes("Due")) {
            return `Reminder: pay the agreed monthly amount before ${customer.next_payment_date}.`;
        }

        return "Subscription active. Reminder will be sent before the due date.";
    }

    const filteredCustomers = useMemo(() => {
        const term = search.toLowerCase();
        return customers.filter((customer) => {
            return [customer.customer_name, customer.contact_person, customer.phone, customer.email, customer.website_url, customer.payment_plan]
                .filter(Boolean)
                .join(" ")
                .toLowerCase()
                .includes(term);
        });
    }, [customers, search]);

    const activeClients = customers.filter((customer) => customer.status !== "SUSPENDED").length;
    const dueSoon = customers.filter((customer) => customer.payment_plan === "SUBSCRIPTION" && getSubscriptionStatus(customer).includes("Due")).length;
    const revenueTarget = customers.reduce((sum, customer) => sum + Number(customer.total_amount || 0), 0);
    const expiredSubscriptionCount = customers.filter((customer) => customer.payment_plan === "SUBSCRIPTION" && (customer.status !== "ACTIVE" || !customer.next_payment_date || new Date(customer.next_payment_date) <= new Date())).length;

    return (
        <>
            <div className="container-fluid py-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2 className="fw-bold">Admin Management</h2>
                        <p className="text-muted">Register clients, assign page access, and keep monthly subscription notifications alive.</p>
                    </div>
                </div>

            {expiredSubscriptionCount > 0 && (
                <div className="alert alert-warning">
                    <strong>Sweet reminder:</strong> {expiredSubscriptionCount} subscription{expiredSubscriptionCount > 1 ? "s" : ""} need payment to continue using the system. Do you like our system? Subscribe to your monthly plan to continue using it.
                </div>
            )}
            {notifications.expiredSubscriptions > 0 && (
                <div className="alert alert-info">
                    <strong>Heads up:</strong> {notifications.expiredSubscriptions} customer subscriptions are expired or due. Reminders will appear on the dashboard for overdue accounts.
                </div>
            )}

            <div className="row g-3 mb-4">
                <div className="col-md-4">
                    <div className="card shadow border-0 bg-primary text-white">
                        <div className="card-body">
                            <div className="small">Active Clients</div>
                            <div className="fs-3 fw-bold">{activeClients}</div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card shadow border-0 bg-warning text-dark">
                        <div className="card-body">
                            <div className="small">Renewals Due Soon</div>
                            <div className="fs-3 fw-bold">{dueSoon}</div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card shadow border-0 bg-success text-white">
                        <div className="card-body">
                            <div className="small">Revenue Collected</div>
                            <div className="fs-3 fw-bold">Ksh {revenueTarget.toLocaleString()}</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-4">
                <div className="col-lg-5">
                    <div className="card shadow border-0">
                        <div className="card-header bg-primary text-white">
                            <h5 className="mb-0">{selectedCustomer ? "Edit Client" : "Add Client"}</h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit} className="d-grid gap-3">
                                <input className="form-control" placeholder="Client / Company Name" value={form.customer_name} onChange={(e) => setForm({ ...form, customer_name: e.target.value })} required />
                                <input className="form-control" placeholder="Contact Person" value={form.contact_person} onChange={(e) => setForm({ ...form, contact_person: e.target.value })} />
                                <input className="form-control" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                                <input className="form-control" type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                                <input className="form-control" placeholder="Website URL" value={form.website_url} onChange={(e) => setForm({ ...form, website_url: e.target.value })} />
                                <textarea className="form-control" rows="2" placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />

                                <div className="row g-2">
                                    <div className="col-md-6">
                                        <label className="form-label">Payment Plan</label>
                                        <select className="form-select" value={form.payment_plan} onChange={(e) => setForm({ ...form, payment_plan: e.target.value })}>
                                            <option value="FULL">Full Payment</option>
                                            <option value="SUBSCRIPTION">Subscription</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Status</label>
                                        <select className="form-select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                                            <option value="ACTIVE">Active</option>
                                            <option value="SUSPENDED">Suspended</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="row g-2">
                                    <div className="col-md-6">
                                        <label className="form-label">Start Date</label>
                                        <input className="form-control" type="date" value={form.start_date} onChange={(e) => setForm({ ...form, start_date: e.target.value })} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">End Date</label>
                                        <input className="form-control" type="date" value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} />
                                    </div>
                                </div>

                                <div className="row g-2">
                                    <div className="col-md-6">
                                        <label className="form-label">Paid Amount</label>
                                        <input className="form-control" type="number" value={form.paid_amount} onChange={(e) => setForm({ ...form, paid_amount: e.target.value })} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Paid Date</label>
                                        <input className="form-control" type="date" value={form.paid_date} onChange={(e) => setForm({ ...form, paid_date: e.target.value })} />
                                    </div>
                                </div>

                                {form.payment_plan === "FULL" ? (
                                    <div className="row g-2">
                                        <div className="col-md-12">
                                            <label className="form-label">Maintenance Fee</label>
                                            <input className="form-control" type="number" value={form.maintenance_fee} onChange={(e) => setForm({ ...form, maintenance_fee: e.target.value })} />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="row g-2">
                                        <div className="col-md-6">
                                            <label className="form-label">Deposit Amount</label>
                                            <input className="form-control" type="number" value={form.deposit_amount} onChange={(e) => setForm({ ...form, deposit_amount: e.target.value })} />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label">Monthly Subscription</label>
                                            <input className="form-control" type="number" value={form.monthly_fee} onChange={(e) => setForm({ ...form, monthly_fee: e.target.value })} />
                                        </div>
                                        <div className="col-md-12">
                                            <label className="form-label">End Month Pay Date</label>
                                            <input className="form-control" type="date" value={form.end_month_pay_date} onChange={(e) => setForm({ ...form, end_month_pay_date: e.target.value })} />
                                        </div>
                                    </div>
                                )}

                                <div>
                                    <label className="form-label">Pages to Grant</label>
                                    <div className="row g-2">
                                        {pages.map((page) => (
                                            <div className="col-md-6" key={page}>
                                                <div className={`border rounded p-2 ${form.pages.includes(page) ? "border-success bg-success bg-opacity-10" : "border-light"}`}>
                                                    <div className="form-check">
                                                        <input className="form-check-input" type="checkbox" checked={form.pages.includes(page)} onChange={() => togglePage(page)} />
                                                        <label className="form-check-label">{page}</label>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <textarea className="form-control" rows="3" placeholder="Notes / package details" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />

                                <div className="d-flex gap-2">
                                    <button className="btn btn-success" type="submit">{selectedCustomer ? "Update Client" : "Save Client"}</button>
                                    <button className="btn btn-outline-secondary" type="button" onClick={resetForm}>Clear</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="col-lg-7">
                    <div className="card shadow border-0 mb-4">
                        <div className="card-header bg-secondary text-white">
                            <h5 className="mb-0">Search Clients</h5>
                        </div>
                        <div className="card-body">
                            <input className="form-control" placeholder="Search by client name, email, phone or website" value={search} onChange={(e) => setSearch(e.target.value)} />
                        </div>
                    </div>

                    <div className="card shadow border-0">
                        <div className="card-header bg-light">
                            <h5 className="mb-0">Client List</h5>
                        </div>
                        <div className="card-body">
                            {loading ? <div className="text-muted">Loading clients...</div> : filteredCustomers.length === 0 ? <div className="text-muted">No clients found.</div> : (
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle">
                                        <thead>
                                            <tr>
                                                <th>Client</th>
                                                <th>Plan</th>
                                                <th>Reminder</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredCustomers.map((customer) => (
                                                <tr key={customer.id}>
                                                    <td>
                                                        <div className="fw-bold">{customer.customer_name}</div>
                                                        <div className="small text-muted">{customer.email || customer.phone || customer.website_url || "-"}</div>
                                                    </td>
                                                    <td>
                                                        <span className={`badge ${customer.payment_plan === "SUBSCRIPTION" ? "bg-info" : "bg-success"}`}>
                                                            {customer.payment_plan === "SUBSCRIPTION" ? "Subscription" : "Full"}
                                                        </span>
                                                        <div className="small text-muted">{customer.pages?.length ? `${customer.pages.length} pages` : "No pages"}</div>
                                                    </td>
                                                    <td>
                                                        <div className="small fw-semibold">{getSubscriptionStatus(customer)}</div>
                                                        <div className="small text-muted">{getReminderMessage(customer)}</div>
                                                    </td>
                                                    <td>
                                                        <div className="d-flex gap-2 flex-wrap">
                                                            <button className="btn btn-sm btn-outline-primary" onClick={() => startEdit(customer)}>Edit</button>
                                                            <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(customer.id)}>Delete</button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
    );
}