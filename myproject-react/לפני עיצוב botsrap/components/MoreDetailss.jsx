import { useEffect,useState } from "react"
import { GetGameById } from "../axios/GameTblAxios"
import { useParams, useNavigate, } from "react-router-dom";


export const MorDetailss=()=>{
    const p=useParams()
    const doSomthing=async()=>{
        if(game==null || game=="")
        {
            let y=(await GetGameById(p.x)).data;
            setGame(y)
        }
        
    }
    const [game,setGame]=useState()
    
    useEffect(()=>{
        doSomthing()
    },[p.x])
    const navigate = useNavigate();
    // פונקציה לסגירת החלון
    const handleClose = () => {
        navigate("/home");
    };
    debugger
    return<div style={{
        position: 'fixed', top: '0', left: '0', width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex',
        justifyContent: 'center', alignItems: 'center', zIndex: '1000'
    }}><div style={{
        backgroundColor: 'white', padding: '20px', borderRadius: '8px', width: '80%', maxWidth: '600px'
    }}>
    
            {game!=null&&<div>
            {/* <p>קוד מוצר {game.gamesId}</p>
            <p>שם מוצר {game.gamesName}</p>
            <p>קוד קטגוריה {game.categoryId}</p>
            <p>מחיר {game.gamesPrice}</p>
            <p>תמונה</p> */}
            <h2>{game.gamesName}</h2>
                    <p><strong>מחיר:</strong> {game.gamesPrice}$</p>
                    <p><strong>קוד מוצר:</strong> {game.gamesId}</p>
                    <p><strong>קוד קטגוריה:</strong> {game.categoryId}</p>
            <img src={`https://localhost:7126/${game.gamesImg}`} style={{ width: '100%', height: '400px' }} ></img>
            <button onClick={handleClose} style={{ marginTop: '20px' }} className="btn btn-outline-dark">חזור</button>
            </div> }
        </div> </div>  
}