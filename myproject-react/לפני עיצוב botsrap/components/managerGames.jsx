import { useContext, useEffect } from "react"
import { useState } from "react"
import { GetAllGames } from "../axios/GameTblAxios"
import mycont from "../myContex"
import { Link, Outlet } from "react-router-dom"
import { AddGame } from "./AddGame"
import { UpdateGame1 } from "./UpdateGame"
import { DeleteGame } from "../axios/GameTblAxios"
export const ManagerGames=()=>{
  const [bouttonAdd,setBouttonAdd]=useState(false)
  const [bouttonDelete,setBouttonDelete]=useState(false)
  const [bouttonUpdate,setBouttonUpdate]=useState(false)
    const doSomthing=async()=>{
        if(list.length==0)
        {
            let y=(await GetAllGames()).data;
            setList(y)
        }
        
    }
    const [list,setList]=useState([])
    useEffect(()=>{
        doSomthing()
    },[])
    //const [ID,setID]=useState()
    const delete1=async(ID)=>{
      let y=await DeleteGame(ID)
      if(y.data)
          alert("המשחק נמחק בהצלחה ")
      else
          alert(" מחיקת המשחק נכשלה")
  }
    return <div dir="rtl" className="container mt-5">
            <div className="card-body" action="/action_page.php" >   
            <table className="table table-hover">
    <thead>
      <tr>
        <th>קוד מוצר</th>
        <th>שם מוצר</th>
        <th>קוד קטגוריה</th>
        <th>מחיר</th> 
        <th>תמונה</th>       
        <th>כמות</th>
        <th>עריכה</th>
        
       </tr>
    </thead>
    <tbody>
    
        {list.map((x,i)=>(<tr key={i} > 
          <td>{x.gamesId}</td>
          <td>{x.gamesName}</td>
          <td>{x.categoryId}</td>
          <td>{x.gamesPrice}</td>
          {/* <td>{x.gamesImg}</td> */}
          <td><img width={'50px'} src={`https://localhost:7126/${x.gamesImg}`}></img></td>
          <td>{x.gamesAmount}</td>          
          <td><button className="btn btn-outline-danger" onClick={()=>delete1(x.gamesId)}>🗑️</button >
          <span>  </span>
          <button className="btn btn-outline-primary" ><Link className="nav-link active" to={`updateGame/${x.gamesId}`} >⇆</Link></button ></td>
          {/* ✍🏻📝🚮 🔄️*/}
        </tr>))}
        
    </tbody>
  </table>
  </div>    
  {/* <button ><Link className="nav-link active" to={`addGame`} >הוספת משחק</Link></button > */}
  <button className="btn btn-outline-success" onClick={()=>setBouttonAdd(!bouttonAdd)}>+</button >
  {bouttonAdd &&<AddGame></AddGame>}
  
  <Outlet></Outlet>
  {/* <br></br>
  <button class="btn btn-secondary"  onClick={()=>setBouttonDelete(!bouttonDelete)} >מחיקת משחק</button >
  {bouttonDelete &&<DeleteGame1></DeleteGame1>}
  <br></br>
  <button class="btn btn-secondary"  onClick={()=>setBouttonUpdate(!bouttonUpdate)} >עידכון משחק</button >
  {bouttonUpdate &&<UpdateGame1></UpdateGame1>}
   */}
    </div>
}