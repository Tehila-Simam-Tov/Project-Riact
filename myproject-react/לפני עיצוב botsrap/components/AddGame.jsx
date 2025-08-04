import { useState } from "react"
import { Add } from "../axios/GameTblAxios"
import { GetCategoryTbl } from "../axios/CategoryTblAxios"
import { useEffect } from "react"

export const AddGame=()=>{
    const [obj,setobj]=useState({"gamesId": 0,
    "gamesName": "string",
    "categoryId": 0,
    "gamesPrice": 0,
    "gamesImg": "string",
    "gamesAmount": 0})
    const add=async()=>{
        let y=await Add(obj)
        if(y.data)
            alert("המשחק נוסף בהצלחה ☺️")
        else
        alert(" 😞הוספת המשחק נכשלה")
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
        <input type={'text'} placeholder="שם מוצר" onBlur={(e)=>setobj({...obj,gamesName:e.target.value})}/>
        {/* <input type={'number'} placeholder="קוד קטגוריה" onBlur={(e)=>setobj({...obj,categoryId:e.target.value})}/> */}
        <select  onBlur={(e)=>setobj({...obj,categoryId:e.target.value})}>
{list.map((e)=>(
    <option value={e.categoryId}>{e.categoryName}
    </option>
))}
        </select>

        {/* <input type={'number'} placeholder="קוד קטגוריה" onBlur={(e)=>setobj({...obj,categoryId:e.target.value})}/> */}
        <input type={'text'} placeholder="מחיר" onBlur={(e)=>setobj({...obj,gamesPrice:e.target.value})}/>
        <input type={'text'} placeholder="שם תמונה" onBlur={(e)=>setobj({...obj,gamesImg:e.target.value})}/>
        <input type={'number'} placeholder="כמות" onBlur={(e)=>setobj({...obj,gamesAmount:e.target.value})}/>
        <input type={'button'} onClick={()=>add()} value="שמור"/>
        
    </div>
    
}