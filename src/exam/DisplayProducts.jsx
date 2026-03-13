import React,{useEffect,useState} from "react"
import "./Table.css"

export default function DisplayProducts(){

const [products,setProducts]=useState([])

useEffect(()=>{

let data=JSON.parse(localStorage.getItem("products")) || []

setProducts(data)

},[])

return(

<div className="table-container">

<h2>Registered Products</h2>

<table>

<thead>

<tr>

<th>Name</th>
<th>Price</th>
<th>Category</th>
<th>Brand</th>
<th>Quantity</th>

</tr>

</thead>

<tbody>

{products.map((item,index)=>(
<tr key={index}>

<td>{item.name}</td>
<td>{item.price}</td>
<td>{item.category}</td>
<td>{item.brand}</td>
<td>{item.quantity}</td>

</tr>
))}

</tbody>

</table>

</div>

)

}