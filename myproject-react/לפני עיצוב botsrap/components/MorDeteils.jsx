import { useContext, useEffect } from "react"
import { useState } from "react"
import { GetAllGames } from "../axios/GameTblAxios"
import mycont from "../myContex"
import { useParams } from "react-router-dom"


export const MorDetails=()=>{
    //שליפת פרטי הקניות של כל הלקוחות מהשרת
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
    let cart=useContext(mycont).cart
    const p=useParams()
    let game=list.find((g=>g.gamesId==p.x))
    debugger
    return<div>פרטים נוספים
    
    
            <p>קוד מוצר {game.gamesId}</p>
            <p>שם מוצר {game.gamesName}</p>
            <p>קוד קטגוריה {game.categoryId}</p>
            <p>מחיר {game.gamesPrice}</p>
            <p>תמונה</p>
            {/* <img width={'50px'} src={`https://localhost:7126/${game.gamesImg}`}></img> */}
            <img width={'50px'} src={`file:///C:/Users/This%20User/Desktop/new%20project%20chanoka/server/server/Properties/${game.gamesImg}`}></img>
            {/* <img width={'50px'} src={`file:///C:/Users/This%20User/Desktop/new%20project%20chanoka/server/server/Properties/pic1.jpg`}></img> */}
        </div>   
}