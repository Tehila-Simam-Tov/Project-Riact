
import { useContext, useEffect, useState } from "react";
import { GetAllGames, DeleteGame } from "../axios/GameTblAxios";
import mycont from "../myContex";
import { Link, Outlet } from "react-router-dom";
import { AddGame } from "./AddGame";

export const ManagerGames = () => {
    const [bouttonAdd, setBouttonAdd] = useState(false);
    const [list, setList] = useState([]);

    const doSomthing = async () => {
        if (list.length === 0) {
            let y = (await GetAllGames()).data;
            setList(y);
        }
    };

    useEffect(() => {
        doSomthing();
    }, []);

    const delete1 = async (ID) => {
        let y = await DeleteGame(ID);
        if (y.data)
            alert("המשחק נמחק בהצלחה");
        else
            alert("מחיקת המשחק נכשלה");
    };

    return (
        <div dir="rtl" className="container mt-5">
            <div className="card-body">
                <h2 className="text-center mb-4">ניהול משחקים</h2>
                <table className="table table-hover">
                    <thead>
                        <tr>
                            <th>קוד מוצר</th>
                            <th>שם מוצר</th>
                            <th>קוד קטגוריה</th>
                            <th>מחיר</th>
                            <th>תמונה</th>
                            <th>כמות</th>
                            <th>עריכה</th>
                        </tr>
                    </thead>
                    <tbody>
                        {list.map((x, i) => (
                            <tr key={i}>
                                <td>{x.gamesId}</td>
                                <td>{x.gamesName}</td>
                                <td>{x.categoryId}</td>
                                <td>{x.gamesPrice}</td>
                                <td><img width={'50px'} src={`https://localhost:7126/${x.gamesImg}`} alt={x.gamesName} /></td>
                                <td>{x.gamesAmount}</td>
                                <td>
                                    <button className="btn btn-outline-danger" onClick={() => delete1(x.gamesId)}>🗑️</button>
                                    <span> </span>
                                    <Link className="btn btn-outline-primary" to={`updateGame/${x.gamesId}`}>⇆</Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <button className="btn btn-outline-success" onClick={() => setBouttonAdd(!bouttonAdd)}>+</button>
            {bouttonAdd && <AddGame />}
            <Outlet />
        </div>
    );
};