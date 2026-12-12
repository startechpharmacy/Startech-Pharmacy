import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Expenses() {

    const [expenses, setExpenses] = useState([]);

    const [form, setForm] = useState({

        title: "",

        category: "Electricity",

        amount: "",

        description: "",

        expense_date: ""

    });

    const [showForm, setShowForm] = useState(false);

    const [from, setFrom] = useState("");

    const [to, setTo] = useState("");

    useEffect(() => {

        loadExpenses();

    }, []);

    async function loadExpenses() {

        try {

            const res = await api.get("/expenses", {

                params: {

                    from,

                    to

                }

            });

            setExpenses(res.data.expenses);

        }

        catch (err) {

            console.log(err);

        }

    }

    async function saveExpense(e) {

        e.preventDefault();

        try {

            await api.post(

                "/expenses",

                form

            );

            alert("Expense added successfully.");

            setShowForm(false);

            setForm({

                title: "",

                category: "Electricity",

                amount: "",

                description: "",

                expense_date: ""

            });

            loadExpenses();

        }

        catch (err) {

            console.log(err);

            alert("Failed to save expense.");

        }

    }

    const totalExpenses = expenses.reduce(

        (sum, item) =>

            sum + Number(item.amount),

        0

    );

    return (

        <div className="container-fluid py-4">

            <div className="card shadow">

                <div className="card-header bg-primary text-white">

                    <div className="d-flex justify-content-between align-items-center">

                        <h3>

                            💰 Pharmacy Expenses

                        </h3>

                        <div>

                            <button

                                className="btn btn-light me-2"

                                onClick={() =>

                                    setShowForm(!showForm)

                                }

                            >

                                +

                            </button>

                        </div>

                    </div>

                </div>

                <div className="card-body">

                    <div className="row mb-4">

                        <div className="col-md-3">

                            <label>

                                From

                            </label>

                            <input

                                type="date"

                                className="form-control"

                                value={from}

                                onChange={(e)=>

                                    setFrom(e.target.value)

                                }

                            />

                        </div>

                        <div className="col-md-3">

                            <label>

                                To

                            </label>

                            <input

                                type="date"

                                className="form-control"

                                value={to}

                                onChange={(e)=>

                                    setTo(e.target.value)

                                }

                            />

                        </div>

                        <div className="col-md-2 d-flex align-items-end">

                            <button

                                className="btn btn-primary w-100"

                                onClick={loadExpenses}

                            >

                                Filter

                            </button>

                        </div>

                        <div className="col-md-4">

                            <div className="alert alert-primary">

                                <strong>

                                    Total Expenses

                                </strong>

                                <br/>

                                KSh {totalExpenses.toLocaleString()}

                            </div>

                        </div>

                    </div>

                    {

                        showForm &&

                        <div className="card mb-4 border-primary">

                            <div className="card-header bg-primary text-white">

                                Add Expense

                            </div>

                            <div className="card-body">

                                <form onSubmit={saveExpense}>

                                    <div className="row">

                                        <div className="col-md-6 mb-3">

                                            <label>

                                                Title

                                            </label>

                                            <input

                                                className="form-control"

                                                value={form.title}

                                                onChange={(e)=>

                                                    setForm({

                                                        ...form,

                                                        title:e.target.value

                                                    })

                                                }

                                            />

                                        </div>

                                        <div className="col-md-6 mb-3">

                                            <label>

                                                Category

                                            </label>

                                            <select

                                                className="form-select"

                                                value={form.category}

                                                onChange={(e)=>

                                                    setForm({

                                                        ...form,

                                                        category:e.target.value

                                                    })

                                                }

                                            >

                                                <option>Electricity</option>

                                                <option>Water</option>

                                                <option>Rent</option>

                                                <option>Transport</option>

                                                <option>Fuel</option>

                                                <option>Salary</option>

                                                <option>Cleaning</option>

                                                <option>Internet</option>

                                                <option>Repairs</option>

                                                <option>Marketing</option>

                                                <option>Miscellaneous</option>

                                            </select>

                                        </div>

                                        <div className="col-md-6 mb-3">

                                            <label>

                                                Amount

                                            </label>

                                            <input

                                                type="number"

                                                className="form-control"

                                                value={form.amount}

                                                onChange={(e)=>

                                                    setForm({

                                                        ...form,

                                                        amount:e.target.value

                                                    })

                                                }

                                            />

                                        </div>

                                        <div className="col-md-6 mb-3">

                                            <label>

                                                Expense Date

                                            </label>

                                            <input

                                                type="date"

                                                className="form-control"

                                                value={form.expense_date}

                                                onChange={(e)=>

                                                    setForm({

                                                        ...form,

                                                        expense_date:e.target.value

                                                    })

                                                }

                                            />

                                        </div>

                                        <div className="col-12 mb-3">

                                            <label>

                                                Description

                                            </label>

                                            <textarea

                                                className="form-control"

                                                rows="3"

                                                value={form.description}

                                                onChange={(e)=>

                                                    setForm({

                                                        ...form,

                                                        description:e.target.value

                                                    })

                                                }

                                            />

                                        </div>

                                        <div className="col-12">

                                            <button

                                                className="btn btn-primary"

                                            >

                                                Save Expense

                                            </button>

                                        </div>

                                    </div>

                                </form>

                            </div>

                        </div>

                    }

                    <table className="table table-bordered table-hover">

                        <thead className="table-primary">

                            <tr>

                                <th>Date</th>

                                <th>Time</th>

                                <th>Title</th>

                                <th>Category</th>

                                <th>Amount</th>

                                <th>Description</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                expenses.map((item)=>(

                                    <tr key={item.id}>

                                        <td>

                                            {item.expense_date}

                                        </td>

                                        <td>

                                            {

                                                new Date(item.created_at)

                                                .toLocaleTimeString()

                                            }

                                        </td>

                                        <td>

                                            {item.title}

                                        </td>

                                        <td>

                                            {item.category}

                                        </td>

                                        <td>

                                            KSh {Number(item.amount).toLocaleString()}

                                        </td>

                                        <td>

                                            {item.description}

                                        </td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}