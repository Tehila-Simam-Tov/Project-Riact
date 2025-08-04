import { useContext, useEffect, useState } from "react";
import { GetAllGames } from "../axios/GameTblAxios";
import mycont from "../myContex";
import { useParams } from "react-router-dom";

export const MorDetails = () => {
    const [list, setList] = useState([]);
    const { cart } = useContext(mycont);
    const p = useParams();

    const fetchGames = async () => {
        if (list.length === 0) {
            const response = await GetAllGames();
            setList(response.data);
        }
    };

    useEffect(() => {
        fetchGames();
    }, []);

    const game = list.find(g => g.gamesId === p.x);

    return (
        <div>
            <h2>פרטים נוספים</h2>
            {game ? (
                <>
                    <p><strong>קוד מוצר:</strong> {game.gamesId}</p>
                    <p><strong>שם מוצר:</strong> {game.gamesName}</p>
                    <p><strong>קוד קטגוריה:</strong> {game.categoryId}</p>
                    <p><strong>מחיר:</strong> {game.gamesPrice}$</p>
                    <p><strong>תמונה:</strong></p>
                    <img width={'50px'} src={`https://localhost:7126/${game.gamesImg}`} alt={game.gamesName} />
                </>
            ) : (
                <p>טוען פרטי מוצר...</p>
            )}
        </div>
    );
};