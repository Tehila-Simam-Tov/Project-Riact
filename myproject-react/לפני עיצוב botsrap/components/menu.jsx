
import { useContext } from "react"
import {NavLink} from "react-router-dom"
import mycont from "../myContex"
export const  Menue=()=>{
  let stlName={
    direction:"rtl" , 
    color:"red",
    position: "absolute", 
    right: "20px", 
    top: "3%", 
    transform: "translateY(-50%)", /* מתקן את המיקום כדי שיהיה בדיוק במרכז */
  }
  let isManager=useContext(mycont).isManager
  let user=useContext(mycont).curent
  let isRegist=useContext(mycont).isRegist
    return <ul className="nav nav-tabs">
  
    <li className="nav-item">
      <NavLink className="nav-link" to={'home'}>בית</NavLink>
    </li>
    <li className="nav-item">
      <NavLink className="nav-link" to={'register'}>רישום</NavLink>
    </li>
    <li className="nav-item">
      <NavLink className="nav-link" to={'login'}>התחברות</NavLink>
    </li>
    {/* <li className="nav-item">
      <span className="nav-link">שלום {user.name}</span>
    </li> */}
    <li className="nav-item">
        <span style={stlName} className="nav-item">שלום {user.name}</span>
    </li>
    {isManager&&<>
      <li className="nav-item">
      <NavLink className="nav-link" to={'managerGames'}>משחקים לעריכת המנהל</NavLink>
    </li>
    <li className="nav-item">
      <NavLink className="nav-link" to={'managerCategory'}>קטגוריות לעריכת המנהל</NavLink>
    </li>    
    </>}
    <li className="nav-item">
      <NavLink className="nav-link" to={'cart'}>סל קניות</NavLink>
    </li>
    {isRegist&&<div>{user.password!=null&&<li className="nav-item">
      <NavLink className="nav-link" to={'user'}>אזור אישי</NavLink>
    </li>}</div>}
   
  </ul>
}