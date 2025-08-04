import { useContext, useState,useEffect } from "react"
import mycont from "../myContex"
import { useNavigate } from "react-router-dom"
import { GetAllBayingTbl, SaveBuying } from "../axios/BuyingTblAxious";
import { GetCustemoreTbl } from "../axios/CustmoreTblAxios"
import { SaveBuyingDetails } from "../axios/BayingDetailsTblAxios";
import {SaveBuyingDetailsTbl} from "../axios/BayingDetailsTblAxios"
import { UpdateAmount } from "../axios/GameTblAxios";

export const FinishBuying=()=>{
    let n=useNavigate();
    let curent=useContext(mycont).curent
    let IsRegist=useContext(mycont).isRegist
    if(IsRegist==false){
        alert("אינך מחוברת הינך מועבר להתחברות")
        n("/login")
    }
        
    let carte = useContext(mycont).shopingCart
    let setCarte = useContext(mycont).setShopingCart 
    let user=useContext(mycont).curent   
    //שליפת טבלת לקוחות 
    const doSomthing=async()=>{        
        if(listCustemoreTbl.length==0)
        {
            let F=(await GetCustemoreTbl()).data;
            setListCustemoreTbl(F)
        }        
    }    
    const [listCustemoreTbl,setListCustemoreTbl]=useState([])
    useEffect(()=>{
        doSomthing()
    },[])
    
    let find1=listCustemoreTbl.find(x=>x.custPass==user.password)
    let custID=0
    if(find1!=null)
        custID=find1.custId
    
    let sum1=0;
    carte.forEach(i => {
        sum1+=i.totalPrice
      });
    
    const ExecuteBuying=async()=>{ 
     let newCarte=[]
    
     carte.forEach(i=>{
        let temp={"gamesId": 0,
     "gamesName": "string",
     "bayingDetailsAmount": 0,
     "gamesPrice": 0,   
     "bayingPrice": 0}
       temp.gamesId=i.gamesID
      // temp.gamesName=i.gamesName
       temp.bayingDetailsAmount=i.amount
       //temp.bayingPrice=i.totalPrice
       newCarte.push(temp) 

     })
     debugger
     let m=(await UpdateAmount(newCarte))
     
    if(m) {
        //אם קיים במלאי שמירת הקניה ופרטי הקניה
    let custBuying = (await SaveBuying(custID,sum1))
    //alert("הקנייה בוצעה בהצלחה")
    //alert(custBuying.data)
    let y=(await SaveBuyingDetailsTbl(custBuying.data,newCarte))
    //alert(y)
    alert("הקנייה בוצעה בהצלחה")
} 
else{
    alert("אזל מהמלאי")
} 
    } 
    
    const [sumOfAll,setSumOfAll]=useState(0)
        return<div className="container mt-5 d-flex justify-content-center"><div className="card" style={{ width: '400px' }}>
             <div className="card-body" action="/action_page.php" >
  <div style={{textAlign:"center"}} class="mb-3">
    <h2  class="form-label">סה"כ לתשלום:</h2>
    <h4>{sum1}</h4>    
  </div>
  <div style={{textAlign:"center"}}>           
           <button className="btn btn-secondary" onClick={()=>ExecuteBuying()}>אישור</button>
        </div></div></div></div>
}