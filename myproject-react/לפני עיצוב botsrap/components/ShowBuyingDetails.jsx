import { useParams, useNavigate, } from "react-router-dom";
import { useEffect,useState } from "react"
import { GetAllBayingDetailsTbl } from "../axios/BayingDetailsTblAxios"

export const ShowBuyingDetails=()=>{
    // פונקציה לסגירת החלון
    const handleClose = () => {
        navigate("/user");
    };
    const navigate = useNavigate();
    let p=useParams()
    const doSomthing=async()=>{
        if(listBayingDetailsTbl.length==0)
        {
            let y=(await GetAllBayingDetailsTbl()).data;
            setListBayingDetailsTbl(y)
        }
    
        
    }
    const [listBayingDetailsTbl,setListBayingDetailsTbl]=useState([])
     useEffect(()=>{
        doSomthing()
    },[])
    let bayingDetails=listBayingDetailsTbl.filter(o=>o.bayingId==p.id)
return<div style={{
    position: 'fixed', top: '0', left: '0', width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex',
    justifyContent: 'center', alignItems: 'center', zIndex: '1000'
}}>
    <div style={{
        backgroundColor: 'white', padding: '20px', borderRadius: '8px', width: '80%', maxWidth: '600px'
    }}>
    
    <h3>פרטי קניה {p.id}:</h3>
      <table dir="rtl" class="table table-striped">
    <thead>
      <tr>
        <th>קוד פרטי קניה:</th>
        <th>קוד מוצר:</th>
        <th>שם מוצר:</th>
        <th>תמונה:</th>
        <th>מחיר ליחידה:</th>
        <th>כמות:</th>    
        
        
      </tr>
    </thead>
    {bayingDetails.length!=0&&<tbody>
    {bayingDetails.map((x,i)=>(<tr key={i}>
    <td>{x.bayingDetailsId}</td>
    <td>{x.gameId}</td>
    <td>{x.gamesName}</td>
    <td><img src={`https://localhost:7126/${x.gamesImg}`} style={{ width: '100%', height: '100px' }} ></img></td>
    <td>{x.gamesPrice}</td>
    <td>{x.bayingDetailsAmount}</td>        
    </tr>
    ))}
             
    </tbody>}
  </table>
  <button onClick={handleClose} style={{ marginTop: '20px' }} className="btn btn-outline-dark">חזור</button>        
            {bayingDetails==null &&<p>פרטי הקנייה לא זמינים כרגע</p>}
    
</div></div>
}