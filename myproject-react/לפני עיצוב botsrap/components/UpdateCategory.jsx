import { useParams } from "react-router-dom"
import { UpdateCategoryTbl } from "../axios/CategoryTblAxios"
import { useState } from "react"
export const UpdateCategory=()=>{
    let p=useParams()
    //const [ID,setID]=useState(p.id)
    let ID=p.id
    const [obj,setobj]=useState({"categoryName": "string"})
    const update=async()=>{
        let y=await UpdateCategoryTbl(parseInt(p.id),obj)
        if(y.data)
            alert("הקטגוריה עודכנה בהצלחה ☺️")
        else
        alert(" עידכון הקטגוריה נכשלה")
    }
    const f1=()=>{
        debugger
        update()
    }

    return <div>
        {/* <input type={'number'} placeholder="קוד משחק" onBlur={(e)=>setID(e.target.value)}/> */}
        <br></br>
        <input type={'text'} placeholder="שם קטגוריה" onBlur={(e)=>setobj({...obj,categoryName:e.target.value})}/>
        <input type={'button'} onClick={()=>f1()} value="שמור"/>
        
    </div>
}