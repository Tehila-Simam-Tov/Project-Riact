import { useContext, useEffect, useState } from "react";
import mycont from "../myContex";
import { useNavigate } from "react-router-dom";
import { GetCustemoreTbl } from "../axios/CustmoreTblAxios";

export const Login = () => {
    const setIsRegist1 = useContext(mycont).setRegist;
    let user = useContext(mycont).curent;
    let setUser = useContext(mycont).setCurent;
    let setManager = useContext(mycont).setIsManager;
    let n = useNavigate();
    
    const [list, setList] = useState([]);

    const doSomthing = async () => {
        if (list.length === 0) {
            let y = (await GetCustemoreTbl()).data;
            setList(y);
        }
    };

    useEffect(() => {
        doSomthing();
    }, []);

    const chekeUser = () => {
        if (list.find(y => y.custPass === user.password && y.custName === user.name)) {
            setIsRegist1(true);
            if (user.name === "מנהל" && user.password === "1234") {
                setManager(true);
            } else {
                setManager(false);
            }
            n("/home");
        } else {
            alert("אינך רשום במערכת, הינך מועבר לרישום");
            n("/register");
            setManager(false);
        }
    };

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">תחום הכניסה</h2>
            <div className="row">
                <div className="col">
                    <input 
                        placeholder="שם" 
                        className="form-control" 
                        type="text" 
                        onBlur={(e) => setUser({ ...user, name: e.target.value })}
                    />
                </div>
                <div className="col">
                    <input 
                        placeholder="סיסמא" 
                        className="form-control" 
                        type="password" 
                        onBlur={(e) => setUser({ ...user, password: e.target.value })}
                    />
                </div>
            </div>
            <button className="btn btn-primary mt-3" onClick={() => chekeUser()}>שלח</button>
        </div>
    );
};