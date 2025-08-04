import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { AddCustemoreTbl } from "../axios/CustmoreTblAxios"
import { useState } from "react"
import mycont from "../myContex"


export const Register=()=>{
let n=useNavigate() 
const setIsRegist1=useContext(mycont).setRegist
 const [obj,setobj]=useState({"custId": 0,
 "custName": "string",
 "custPass": "string",
 "custCreditDetails": "string"})
    const add=async()=>{
     let str=""+obj.custCreditDetails
     if(str.length!=16){
      alert("בעיה בכרטיס האשראי")
      return
     }

        let y=await AddCustemoreTbl(obj)
        if(y.data){
            alert("נרשמת בהצלחה☺️")
            setIsRegist1(true)
        }
        else{
        alert("הרישום נכשל ")
        setIsRegist1(false)
    }
        n("/home")

    }
    const chekeCard=(e)=>{
      let str=""+e
      if(str.length!=16)
      setobj({...obj,custCreditDetails: e.target.value})
    }
return<div className="container mt-5 d-flex justify-content-center" ><div className="card" style={{ width: '400px' }}>
     <div className="card-body" action="/action_page.php" >
  <div class="mb-3 mt-3">
    <label for="email" class="form-label">שם:</label>
    <input  className="form-control" placeholder="שם" type={'text'} onBlur={(e)=>setobj({...obj,custName: e.target.value})}></input><br></br>
    
  </div>
  <div class="mb-3">
    <label for="pwd" class="form-label">תעודת זהות:</label>
    <input   className="form-control" placeholder="תעודת זהות" type={'password'} onBlur={(e)=>setobj({...obj,custPass: e.target.value})}></input>
    
  </div>
  <div class="mb-3">
    <label for="pwd" class="form-label">פרטי אשראי:</label>
    <input  className="form-control" placeholder="פרטי אשראי" type={"text"} onBlur={(e)=>setobj({...obj,custCreditDetails: e.target.value})}></input>
    
  </div><div style={{textAlign:"center"}}>
  <button type="submit" className="btn btn-primary " onClick={()=>add()}>שלח</button></div>
  </div>
    {/* <div class="card-body">
      <h4 class="card-title">פרטי רישום</h4>
       
  </div>
    <input  className="form-control" placeholder="שם" type={'text'} onBlur={(e)=>setobj({...obj,custName: e.target.value})}></input><br></br>
    <input  className="form-control" placeholder="תעודת זהות" type={'password'} onBlur={(e)=>setobj({...obj,custPass: e.target.value})}></input><br></br>
    <input  className="form-control" placeholder="פרטי אשראי" type={"number"} onBlur={(e)=>setobj({...obj,custCreditDetails: e.target.value})}></input><br></br>
    <button type="submit" className="btn btn-primary" onClick={()=>add()}>שלח</button> */}
</div></div>
}