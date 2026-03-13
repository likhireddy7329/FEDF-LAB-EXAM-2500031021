import React from "react"
import {Link} from "react-router-dom"
import "./Navbar.css"

export default function Navbar(){

return(

<nav className="navbar">

<div className="nav-left">
<h2>React App</h2>
</div>

<div className="nav-right">

<Link to="/">Home</Link>
<Link to="/api">API Data</Link>
<Link to="/register">Product Registration</Link>
<Link to="/display">Display Products</Link>

</div>

</nav>

)

}