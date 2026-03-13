import React from "react"
import {BrowserRouter,Routes,Route} from "react-router-dom"

import Navbar from "./exam/Navbar"
import ApiData from "./exam/ApiData" 
import Home from "./exam/Home"
import ProductRegistration from "./exam/ProductRegistration"
import DisplayProducts from "./exam/DisplayProducts"

function App(){
return(

<BrowserRouter>

<Navbar/>

<Routes>

<Route path="/" element={<Home/>}/>
<Route path="/api" element={<ApiData/>}/>
<Route path="/register" element={<ProductRegistration/>}/>
<Route path="/display" element={<DisplayProducts/>}/>

</Routes>

</BrowserRouter>

)
}

export default App