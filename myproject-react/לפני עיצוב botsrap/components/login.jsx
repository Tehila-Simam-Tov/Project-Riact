import { useContext, useState } from "react"
import mycont from "../myContex"
import { useNavigate } from "react-router-dom"
import { GetCustemoreTbl } from "../axios/CustmoreTblAxios"
import { useEffect } from "react"

export const  Login=()=>{
    debugger
    const setIsRegist1=useContext(mycont).setRegist    
    //שם המשתמש
    let user=useContext(mycont).curent
    let setUser=useContext(mycont).setCurent
    let setManager=useContext(mycont).setIsManager
    //const [manegar,setManegar]=useState()
    let n=useNavigate()
    const doSomthing=async()=>{
        if(list.length==0)
        {
            let y=(await GetCustemoreTbl()).data;
            setList(y)
        }
        
    }
    const [list,setList]=useState([])
    useEffect(()=>{
        doSomthing()
    },[])
    const chekeUser=()=>{        
        if(list.find(y=>y.custPass===user.password && y.custName===user.name)){
            setIsRegist1(true)
        if(user.name=="מנהל" && user.password=="1234"){                   
            setManager(true)    
        }  
    else{        
        setManager(false)
        // n("/pay")
    }
    n("/home") 
}
else{
    alert("אינך רשום במערכת, הינך מועבר לרישום")
    n("/register")
    setManager(false)
}

    
    }
    return <div>Login

  <div class="row">
    <div class="col">
    <input placeholder="שם"  className="form-control" type={"text"} onBlur={(e)=>setUser({...user,name: e.target.value})}></input>
    </div>
    <div class="col">
    <input placeholder="סיסמא"  className="form-control" type={"password"} onBlur={(e)=>setUser({...user,password: e.target.value})}></input>
    </div>
        </div>
        
        <button className="btn btn-primary " onClick={()=>chekeUser()}>שלח</button>
    </div>
}