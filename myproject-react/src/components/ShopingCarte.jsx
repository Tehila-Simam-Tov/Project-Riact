
import mycont from "../myContex";
import { useContext } from "react";
import { useNavigate, useLocation } from 'react-router-dom';

export const ShopingCarte = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { shopingCart, setShopingCart, Refresh } = useContext(mycont);

    const updateCart = (item, change) => {
        const updatedCart = shopingCart.map(cartItem => {
            if (cartItem.gamesID === item.gamesID) {
                const newAmount = cartItem.amount + change;
                return {
                    ...cartItem,
                    amount: newAmount > 0 ? newAmount : 0,
                    totalPrice: newAmount > 0 ? (newAmount * cartItem.price) : 0
                };
            }
            return cartItem;
        }).filter(cartItem => cartItem.amount > 0);

        setShopingCart(updatedCart);
    };

    const removeItem = (item) => {
        const updatedCart = shopingCart.filter(cartItem => cartItem.gamesID !== item.gamesID);
        setShopingCart(updatedCart);
    };

    const handleNavigation = () => {
        const previousPath = location.pathname;
        navigate('/');
        setTimeout(() => {
            navigate(previousPath);
        }, 50);
    };

    return (
        <div dir="rtl" className="container mt-5">
            <div className="card-body">
                <table className="table table-hover">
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
                        {shopingCart.map((item, index) => (
                            <tr key={index}>
                                <td>{item.gamesID}</td>
                                <td>{item.gamesName}</td>
                                <td>{item.amount}</td>
                                <td>{item.price}</td>
                                <td>{item.totalPrice}</td>
                                <td>
                                    <button className="btn btn-outline-success" onClick={() => { updateCart(item, 1); handleNavigation(); }}>+</button>
                                    <span> </span>
                                    <button className="btn btn-outline-warning" onClick={() => { updateCart(item, -1); handleNavigation(); }}>-</button>
                                    <span> </span>
                                    <button className="btn btn-outline-danger" onClick={() => { removeItem(item); handleNavigation(); }}>🗑️</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <button className="btn btn-secondary" onClick={() => navigate("/pay")}>לתשלום</button>
        </div>
    );
};