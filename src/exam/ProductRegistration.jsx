import React,{useState} from "react"
import "./Form.css"

export default function ProductRegistration(){

const [product,setProduct]=useState({

name:"",
price:"",
category:"",
brand:"",
quantity:""

})

const handleChange=(e)=>{
setProduct({...product,[e.target.name]:e.target.value})
}

const handleSubmit=(e)=>{

e.preventDefault()

let products = JSON.parse(localStorage.getItem("products")) || []

products.push(product)

localStorage.setItem("products",JSON.stringify(products))

alert("Product Stored in Local Storage")

setProduct({
name:"",
price:"",
category:"",
brand:"",
quantity:""
})

}

return(

<div className="form-container">

<h2>Add Products</h2>

<form onSubmit={handleSubmit}>

<label>Enter Product Name</label>
<input
type="text"
name="name"
placeholder="Enter Product Name"
value={product.name}
onChange={handleChange}
/>

<label>Enter Price</label>
<input
type="number"
name="price"
placeholder="Enter Price"
value={product.price}
onChange={handleChange}
/>

<label>Enter Category</label>
<input
type="text"
name="category"
placeholder="Enter Category"
value={product.category}
onChange={handleChange}
/>

<label>Enter Brand</label>
<input
type="text"
name="brand"
placeholder="Enter Brand"
value={product.brand}
onChange={handleChange}
/>

<label>Enter Quantity</label>
<input
type="number"
name="quantity"
placeholder="Enter Quantity"
value={product.quantity}
onChange={handleChange}
/>

<button type="submit">Register Product</button>

</form>

</div>

)

}