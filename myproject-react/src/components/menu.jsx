import { useContext } from "react";
import { NavLink } from "react-router-dom";
import mycont from "../myContex";

export const Menue = () => {
    let stlName = {
        direction: "rtl",
        color: "red",
        position: "absolute",
        right: "20px",
        top: "3%",
        transform: "translateY(-50%)",
    };

    let { isManager, curent: user, isRegist } = useContext(mycont);
    
    return (
        <ul className="nav nav-tabs">
            <li className="nav-item">
                <NavLink className="nav-link" to={'home'}>בית</NavLink>
            </li>
            <li className="nav-item">
                <NavLink className="nav-link" to={'register'}>רישום</NavLink>
            </li>
            <li className="nav-item">
                <NavLink className="nav-link" to={'login'}>התחברות</NavLink>
            </li>
            <li className="nav-item">
                <span style={stlName} className="nav-link">שלום {user.name}</span>
            </li>
            {isManager && (
                <>
                    <li className="nav-item">
                        <NavLink className="nav-link" to={'managerGames'}>משחקים לעריכת המנהל</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to={'managerCategory'}>קטגוריות לעריכת המנהל</NavLink>
                    </li>
                </>
            )}
            <li className="nav-item">
                <NavLink className="nav-link" to={'cart'}>סל קניות</NavLink>
            </li>
            {isRegist && user.password && (
                <li className="nav-item">
                    <NavLink className="nav-link" to={'user'}>אזור אישי</NavLink>
                </li>
            )}
        </ul>
    );
};