import { useState } from "react";
import { AddCategoryTbl } from "../axios/CategoryTblAxios";

export const AddCategory = () => {
    const [obj, setobj] = useState({ "categoryName": "string" });

    const add = async () => {
        let y = await AddCategoryTbl(obj);
        if (y.data)
            alert("הקטגוריה נוספה בהצלחה ☺️");
        else
            alert(" 😞הוספת הקטגוריה נכשלה");
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">הוסף קטגוריה חדשה</h2>
            <div className="card">
                <div className="card-body">
                    <form>
                        <div className="form-group">
                            <label htmlFor="categoryName">שם קטגוריה</label>
                            <input
                                type="text"
                                className="form-control"
                                id="categoryName"
                                placeholder="הכנס שם קטגוריה"
                                onBlur={(e) => setobj({ ...obj, categoryName: e.target.value })}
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