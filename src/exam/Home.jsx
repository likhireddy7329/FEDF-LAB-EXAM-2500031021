import React from "react"
import "./Home.css"

export default function Home(){

return(

<div className="home">

<div className="card">

<img 
src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d"
alt="product"
className="home-img"
/>

<h2>Product Management System</h2>

<p>

This application allows users to register products, view
registered products, and fetch product related data
from an API. The product details entered in the
registration form are stored in local storage so that
they remain available even after refreshing the page.

</p>

</div>

</div>

)

}