import { useState } from "react"
import {AddCategoryTbl} from "../axios/CategoryTblAxios"

export const AddCategory=()=>{
    const [obj,setobj]=useState({"categoryName": "string"})
    const add=async()=>{
        let y=await AddCategoryTbl(obj)
        if(y.data)
            alert("הקטגוריה נוספה בהצלחה ☺️")
        else
        alert(" 😞הוספת הקטגוריה נכשלה")
    }
    return <div>
        <input type={'text'} placeholder="שם קטגוריה" onBlur={(e)=>setobj({...obj,categoryName:e.target.value})}/>
        <input type={'button'} onClick={()=>add()} value="שמור"/>
        
    </div>
}