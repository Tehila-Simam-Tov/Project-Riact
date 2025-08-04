import { useState } from "react"
import { UpdateGame } from "../axios/GameTblAxios"
import { useParams } from "react-router-dom"
import { GetCategoryTbl } from "../axios/CategoryTblAxios"
import { useEffect } from "react"

export const UpdateGame1=()=>{
    let p=useParams()
    //const [ID,setID]=useState(p.id)
    let ID=p.id
    debugger
    const [obj,setobj]=useState({"gamesId": 0,
    "gamesName": "string",
    "categoryId": 0,
    "gamesPrice": 0,
    "gamesImg": "string",
    "gamesAmount": 0})

    const update=async()=>{
        let y=await UpdateGame(parseInt(p.id) ,obj)
        debugger
        if(y.data)
            alert("המשחק עודכן בהצלחה ☺️")
        else
        alert(" עידכון המשחק נכשלה")
    }
    const f1=()=>{
        debugger
        update()
    }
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
    return <div>
        {/* <input type={'number'} placeholder="קוד משחק" onBlur={(e)=>setID(e.target.value)}/> */}
        <br></br>
        <input type={'text'} placeholder="שם מוצר" onBlur={(e)=>setobj({...obj,gamesName:e.target.value})}/>
        {/* <input type={'number'} placeholder="קוד קטגוריה" onBlur={(e)=>setobj({...obj,categoryId:e.target.value})}/> */}
        <select onBlur={(e)=>setobj({...obj,categoryId:e.target.value})}>
{list.map((e)=>(
    <option value={e.categoryId}>
        {e.categoryId}
        
    </option>
))}
        </select>
        <input type={'text'} placeholder="מחיר" onBlur={(e)=>setobj({...obj,gamesPrice:e.target.value})}/>
        <input type={'text'} placeholder="שם תמונה" onBlur={(e)=>setobj({...obj,gamesImg:e.target.value})}/>
        <input type={'number'} placeholder="כמות" onBlur={(e)=>setobj({...obj,gamesAmount:e.target.value})}/>
        <input type={'button'} onClick={()=>f1()} value="שמור"/>
        
    </div>
    
}