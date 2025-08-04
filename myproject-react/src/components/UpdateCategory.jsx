import { useParams } from "react-router-dom";
import { UpdateCategoryTbl } from "../axios/CategoryTblAxios";
import { useState } from "react";

export const UpdateCategory = () => {
    const { id } = useParams();
    const [obj, setObj] = useState({ categoryName: "" });

    const update = async () => {
        const response = await UpdateCategoryTbl(parseInt(id), obj);
        if (response.data) {
            alert("הקטגוריה עודכנה בהצלחה ☺️");
        } else {
            alert("עידכון הקטגוריה נכשלה");
        }
    };

    return (
        <div>
            <br />
            <input 
                type="text" 
                placeholder="שם קטגוריה" 
                onBlur={(e) => setObj({ ...obj, categoryName: e.target.value })} 
            />
            <input 
                type="button" 
                onClick={update} 
                value="שמור" 
            />
        </div>
    );
};
