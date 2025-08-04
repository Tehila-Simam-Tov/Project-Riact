import { useEffect, useState } from "react";
import { GetGameById } from "../axios/GameTblAxios";
import { useParams, useNavigate } from "react-router-dom";

export const MorDetailss = () => {
    const p = useParams();
    const [game, setGame] = useState();
    const navigate = useNavigate();

    const doSomthing = async () => {
        if (!game) {
            let response = await GetGameById(p.x);
            setGame(response.data);
        }
    };

    useEffect(() => {
        doSomthing();
    }, [p.x]);

    const handleClose = () => {
        navigate("/home");
    };

    return (
        <div style={{
            position: 'fixed', top: '0', left: '0', width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex',
            justifyContent: 'center', alignItems: 'center', zIndex: '1000'
        }}>
            <div className="bg-white p-4 rounded" style={{ width: '80%', maxWidth: '600px' }}>
                {game && (
                    <div>
                        <h2 className="text-center">{game.gamesName}</h2>
                        <p><strong>מחיר:</strong> {game.gamesPrice}$</p>
                        <p><strong>קוד מוצר:</strong> {game.gamesId}</p>
                        <p><strong>קוד קטגוריה:</strong> {game.categoryId}</p>
                        <img src={`https://localhost:7126/${game.gamesImg}`} className="img-fluid" style={{ height: '400px' }} alt={game.gamesName} />
                        <button onClick={handleClose} className="btn btn-outline-dark mt-3">חזור</button>
                    </div>
                )}
            </div>
        </div>
    );
};