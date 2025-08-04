import { useEffect,useState } from "react"
import { Link, Outlet } from "react-router-dom"
import {GetCategoryTbl,DeleteCategoryTbl} from "../axios/CategoryTblAxios"
import { AddCategory } from "./AddCategory"
export const ManagerCategory=()=>{
    const [bouttonAdd,setBouttonAdd]=useState(false)    
      const doSomthing=async()=>{
          if(list.length==0)
          {
              let y=(await GetCategoryTbl()).data;
              setList(y)
          }
          
      }
      const [list,setList]=useState([])
      useEffect(()=>{
          doSomthing()
      },[])
      
      const delete1=async(ID)=>{
        let y=await DeleteCategoryTbl(ID)
        if(y.data)
            alert("הקטגוריה נמחק בהצלחה ")
        else
            alert(" מחיקת הקטגוריה נכשלה")
    }
    return<div dir="rtl" className="container mt-5">
        <div className="card-body" action="/action_page.php" >
                   
    <table class="table table-hover">
<thead>
<tr>
<th>קוד קטגוריה</th>
<th>שם קטגוריה</th>
<th>עריכה</th>
</tr>
</thead>
<tbody>

{list.map((x,i)=>(<tr key={i} > 
  <td>{x.categoryId}</td>
  <td>{x.categoryName}</td>
   <td><button className="btn btn-outline-danger" onClick={()=>delete1(x.categoryId)}>🗑️</button >
  <span> </span>
  <button className="btn btn-outline-primary" ><Link className="nav-link active" to={`updateCategory/${x.categoryId}`} >⇆</Link></button ></td>
</tr>))}

</tbody>
</table>
</div>
<button className="btn btn-outline-success" onClick={()=>setBouttonAdd(!bouttonAdd)}>+</button >
{bouttonAdd &&<AddCategory></AddCategory>}
<Outlet></Outlet>
</div>

}