import mycont from "../myContex"
import { useContext, useEffect } from "react"
import { useState } from "react"
import { Link, Outlet } from "react-router-dom"
import { useLocation, useNavigate } from 'react-router-dom';

export const ShopingCarte = () => {
    const n = useNavigate();
    let carte = useContext(mycont).shopingCart
    let setCarte = useContext(mycont).setShopingCart
    let Refresh1=useContext(mycont).Refresh
    //משתנים לרענון
    const navigate = useNavigate();
    const location = useLocation();
    const pluse = (x) => {
        debugger
        let s = carte.find(y => y.gamesID == x.gamesID)
        s.amount = s.amount + 1
        s.totalPrice = s.totalPrice + s.price
       // Refresh1()
       //רענון
            // navigate(0); // זה ירענן את הדף הנוכחי
            const previousPath = location.pathname; // אחסון נתיב נוכחי

            navigate('/');// נווט לדף הבית

            //לאחר עיכוב שצוין, הוא מנווט בחזרה לנתיב השמור המקורי
            setTimeout(() => { // אופציונלי לרענן את הדף
                // window.history.back(); // זה יחזיר את המשתמש לדף הקודם

                navigate(previousPath); // נווט חזרה לנתיב הקודם לאחר עיכוב(50)
            }, 50);
    }
    const minuse = (x) => {
        let s = carte.find(y => y.gamesID == x.gamesID)
        s.amount = s.amount - 1
        s.totalPrice = s.totalPrice - s.price
        if(s.amount==0){
            const newCarte=carte.filter(y=>y.gamesID!=x.gamesID)
            setCarte(newCarte)
        }
        
         //רענון
            // navigate(0); // זה ירענן את הדף הנוכחי
            const previousPath = location.pathname; // אחסון נתיב נוכחי

            navigate('/');// נווט לדף הבית

            //לאחר עיכוב שצוין, הוא מנווט בחזרה לנתיב השמור המקורי
            setTimeout(() => { // אופציונלי לרענן את הדף
                // window.history.back(); // זה יחזיר את המשתמש לדף הקודם

                navigate(previousPath); // נווט חזרה לנתיב הקודם לאחר עיכוב(50)
            }, 50);
            
    }
    const garbeg=(x)=>{
       
            const newCarte=carte.filter(y=>y.gamesID!=x.gamesID)
            setCarte(newCarte)
    }
    return <div dir="rtl" className="container mt-5">
        {/* className={arrColor[(i++)% arrColor.length]} */}
        <div className="card-body" action="/action_page.php" >
        <table class="table table-hover">
            <thead>
                <tr>
                    <th>קוד מוצר</th>
                    <th>שם מוצר</th>
                    <th>כמות</th>
                    <th>מחיר ליחידה</th>
                    <th>מחיר סופי</th>
                    <th>עידכון</th>
                    
                </tr>
            </thead>
            <tbody>

                {carte.map((x, i) => (<tr key={i} >
                    <td>{x.gamesID}</td>
                    <td>{x.gamesName}</td>
                    <td>{x.amount}</td>
                    <td>{x.price}</td>
                    <td>{x.totalPrice}</td>
                    
                    <td><button className="btn btn-outline-success" onClick={() => pluse(x)}>+</button><span> </span>
                    <button className="btn btn-outline-warning" onClick={() => minuse(x)}>-</button><span> </span>
                    <button className="btn btn-outline-danger" onClick={() => garbeg(x)}>🗑️</button></td>
                </tr>))}

            </tbody>
        </table></div>
        <button className="btn btn-secondary" onClick={()=>n("/pay")}>לתשלום</button>
        
    </div>
}
