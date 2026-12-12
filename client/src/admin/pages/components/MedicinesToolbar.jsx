export default function MedicineToolbar({

    search,
    setSearch,

    categories,
    category,
    setCategory,

    suppliers,
    supplier,
    setSupplier,

    onAdd

}) {

    return (

        <div className="card shadow-sm mb-4">

            <div className="card-body">

                <div className="row g-3 align-items-center">

                    <div className="col-lg-4">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="🔍 Search medicine..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>

                    <div className="col-lg-3">

                        <select
                            className="form-select"
                            value={category}
                            onChange={(e) =>
                                setCategory(e.target.value)
                            }
                        >

                            <option value="">
                                All Categories
                            </option>

                            {categories.map((cat) => (

                                <option
                                    key={cat.id}
                                    value={cat.id}
                                >
                                    {cat.category_name}
                                </option>

                            ))}

                        </select>

                    </div>

                    <div className="col-lg-3">

                        <select
                            className="form-select"
                            value={supplier}
                            onChange={(e) =>
                                setSupplier(e.target.value)
                            }
                        >

                            <option value="">
                                All Suppliers
                            </option>

                            {suppliers.map((sup) => (

                                <option
                                    key={sup.id}
                                    value={sup.id}
                                >
                                    {sup.supplier_name}
                                </option>

                            ))}

                        </select>

                    </div>

                    <div className="col-lg-2 d-grid">

                        <button
                            className="btn btn-primary"
                            onClick={onAdd}
                        >
                            + Add Medicine
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}