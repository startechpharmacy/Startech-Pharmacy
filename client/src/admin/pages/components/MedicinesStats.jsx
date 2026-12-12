export default function MedicineStats({ medicines }) {

    const total = medicines.length;

    const inStock = medicines.filter(
        m => Number(m.stock_quantity) > Number(m.reorder_level)
    ).length;

    const lowStock = medicines.filter(
        m =>
            Number(m.stock_quantity) <= Number(m.reorder_level) &&
            Number(m.stock_quantity) > 0
    ).length;

    const outStock = medicines.filter(
        m => Number(m.stock_quantity) === 0
    ).length;

    const Card = ({ title, value, color }) => (

        <div className="col-lg-3 col-md-6">

            <div className={`card text-white bg-${color} shadow`}>

                <div className="card-body">

                    <h6>{title}</h6>

                    <h2>{value}</h2>

                </div>

            </div>

        </div>

    );

    return (

        <div className="row mb-4">

            <Card
                title="Total Medicines"
                value={total}
                color="primary"
            />

            <Card
                title="In Stock"
                value={inStock}
                color="success"
            />

            <Card
                title="Low Stock"
                value={lowStock}
                color="warning"
            />

            <Card
                title="Out Of Stock"
                value={outStock}
                color="danger"
            />

        </div>

    );

}