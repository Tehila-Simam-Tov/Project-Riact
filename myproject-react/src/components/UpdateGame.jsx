
import { useState, useEffect } from "react";
import { UpdateGame } from "../axios/GameTblAxios";
import { useParams } from "react-router-dom";
import { GetCategoryTbl } from "../axios/CategoryTblAxios";

export const UpdateGame1 = () => {
    const { id } = useParams();
    const [obj, setObj] = useState({
        gamesId: 0,
        gamesName: "",
        categoryId: 0,
        gamesPrice: 0,
        gamesImg: "",
        gamesAmount: 0
    });
    const [list, setList] = useState([]);

    const fetchCategories = async () => {
        const response = await GetCategoryTbl();
        setList(response.data);
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const update = async () => {
        const response = await UpdateGame(parseInt(id), obj);
        if (response.data) {
            alert("המשחק עודכן בהצלחה ☺️");
        } else {
            alert("עידכון המשחק נכשלה");
        }
    };

    return (
        <div>
            <input 
                type="text" 
                placeholder="שם מוצר" 
                onBlur={(e) => setObj({ ...obj, gamesName: e.target.value })} 
            />
            <select onBlur={(e) => setObj({ ...obj, categoryId: e.target.value })}>
                <option value="">בחר קטגוריה</option>
                {list.map((category) => (
                    <option key={category.categoryId} value={category.categoryId}>
                        {category.categoryId}
                    </option>
                ))}
            </select>
            <input 
                type="text" 
                placeholder="מחיר" 
                onBlur={(e) => setObj({ ...obj, gamesPrice: parseFloat(e.target.value) })} 
            />
            <input 
                type="text" 
                placeholder="שם תמונה" 
                onBlur={(e) => setObj({ ...obj, gamesImg: e.target.value })} 
            />
            <input 
                type="number" 
                placeholder="כמות" 
                onBlur={(e) => setObj({ ...obj, gamesAmount: parseInt(e.target.value) })} 
            />
            <input 
                type="button" 
                onClick={update} 
                value="שמור" 
            />
        </div>
    );
};