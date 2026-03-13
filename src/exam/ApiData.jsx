import React,{useEffect,useState} from "react"
import "./Table.css"

export default function ApiData(){

const [posts,setPosts]=useState([])

useEffect(()=>{

fetch("https://dummy-json.mock.beeceptor.com/posts")
.then(res=>res.json())
.then(data=>setPosts(data))

},[])

return(

<div className="table-container">

<h2>API Data</h2>

<table>

<thead>

<tr>
<th>ID</th>
<th>Title</th>
<th>Body</th>
</tr>

</thead>

<tbody>

{posts.map((item)=>(
<tr key={item.id}>

<td>{item.id}</td>
<td>{item.title}</td>
<td>{item.body}</td>

</tr>
))}

</tbody>

</table>

</div>

)

}