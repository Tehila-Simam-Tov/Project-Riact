import logo from './logo.svg';
import './App.css';
import {BrowserRouter} from "react-router-dom"
import { Menue } from './components/menu';
import { MyRouting } from './components/myrouting';
import { useState } from "react"
import { Myprovider } from './myContex';
import { useLocation, useNavigate } from 'react-router-dom';



function App()  {
  //האם הלקוח רשום
  const [isRegist,setRegist] =useState(false) 
  //הגדרת סל קניות
  const [cart,setCart]=useState([])
  //האם זה מנהל
  const [isManager,setIsManager]=useState(false)
  //שם משתמש
  const [curent,setCurent]=useState({name:"לא מחובר",password:""})
  const Refresh=()=>{
    //משתנים לרענון
    const navigate = useNavigate();
    const location = useLocation();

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
  const store={
    shopingCart:cart,
    setShopingCart:setCart,
    isManager:isManager,
    setIsManager:setIsManager,
    curent:curent,
    setCurent:setCurent,    
    Refresh:Refresh,
    isRegist:isRegist,
    setRegist,setRegist

  }
  return (
    <div >
      <Myprovider value={store}>
    <BrowserRouter>
    <Menue></Menue>
    <MyRouting></MyRouting>
    </BrowserRouter>
    </Myprovider>
    </div>
  );
}

export default App;
