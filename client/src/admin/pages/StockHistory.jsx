import {useEffect,useState} from "react";
import api from "../../services/api";

export default function StockHistory(){

const [history,setHistory]=useState([]);

useEffect(()=>{

loadHistory();

},[]);

async function loadHistory(){

const res=await api.get("/stock/history");

setHistory(res.data.history);

}

return(

<div className="container-fluid py-4">

<h2 className="fw-bold mb-4">

Stock Movement History

</h2>

<div className="card shadow">

<div className="card-body">

<table className="table table-striped">

<thead>

<tr>

<th>#</th>

<th>Date</th>

<th>Medicine</th>

<th>Type</th>

<th>Quantity</th>

<th>Reason</th>

</tr>

</thead>

<tbody>

{

history.map((row,index)=>(

<tr key={row.id}>

<td>{index+1}</td>

<td>

{new Date(row.movement_date).toLocaleString()}

</td>

<td>

{row.medicine_name}

</td>

<td>

{

row.movement_type==="IN"

?

<span className="badge bg-success">

IN

</span>

:

<span className="badge bg-danger">

OUT

</span>

}

</td>

<td>

{row.quantity}

</td>

<td>

{row.reason}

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