
import { useState, useEffect } from "react";
import { Add } from "../axios/GameTblAxios";
import { GetCategoryTbl } from "../axios/CategoryTblAxios";

export const AddGame = () => {
    const [obj, setobj] = useState({
        "gamesId": 0,
        "gamesName": "string",
        "categoryId": 0,
        "gamesPrice": 0,
        "gamesImg": "string",
        "gamesAmount": 0
    });
    
    const [list, setList] = useState([]);

    const add = async () => {
        let y = await Add(obj);
        if (y.data)
            alert("המשחק נוסף בהצלחה ☺️");
        else
            alert("😞 הוספת המשחק נכשלה");
    }

    const doSomthing = async () => {
        if (list.length === 0) {
            let y = (await GetCategoryTbl()).data;
            setList(y);
        }
    }

    useEffect(() => {
        doSomthing();
    }, []);

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">הוסף משחק חדש</h2>
            <div className="card">
                <div className="card-body">
                    <form>
                        <div className="form-group">
                            <label htmlFor="gamesName">שם מוצר</label>
                            <input
                                type="text"
                                className="form-control"
                                id="gamesName"
                                placeholder="הכנס שם מוצר"
                                onBlur={(e) => setobj({ ...obj, gamesName: e.target.value })}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="categoryId">קטגוריה</label>
                            <select
                                className="form-control"
                                id="categoryId"
                                onBlur={(e) => setobj({ ...obj, categoryId: e.target.value })}
                            >
                                {list.map((e) => (
                                    <option key={e.categoryId} value={e.categoryId}>{e.categoryName}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label htmlFor="gamesPrice">מחיר</label>
                            <input
                                type="number"
                                className="form-control"
                                id="gamesPrice"
                                placeholder="הכנס מחיר"
                                onBlur={(e) => setobj({ ...obj, gamesPrice: e.target.value })}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="gamesImg">שם תמונה</label>
                            <input
                                type="text"
                                className="form-control"
                                id="gamesImg"
                                placeholder="הכנס שם תמונה"
                                onBlur={(e) => setobj({ ...obj, gamesImg: e.target.value })}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="gamesAmount">כמות</label>
                            <input
                                type="number"
                                className="form-control"
                                id="gamesAmount"
                                placeholder="הכנס כמות"
                                onBlur={(e) => setobj({ ...obj, gamesAmount: e.target.value })}
                            />
                        </div>
                        <button type="button" className="btn btn-primary mt-3" onClick={() => add()}>
                            שמור
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};