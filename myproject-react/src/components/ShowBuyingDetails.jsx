import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { GetAllBayingDetailsTbl } from "../axios/BayingDetailsTblAxios";

export const ShowBuyingDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    
    const [listBayingDetailsTbl, setListBayingDetailsTbl] = useState([]);

    const fetchBuyingDetails = async () => {
        const response = await GetAllBayingDetailsTbl();
        setListBayingDetailsTbl(response.data);
    };

    useEffect(() => {
        fetchBuyingDetails();
    }, []);

    const bayingDetails = listBayingDetailsTbl.filter(o => o.bayingId === id);

    const handleClose = () => {
        navigate("/user");
    };

    return (
        <div style={{
            position: 'fixed', top: '0', left: '0', width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex',
            justifyContent: 'center', alignItems: 'center', zIndex: '1000'
        }}>
            <div style={{
                backgroundColor: 'white', padding: '20px', borderRadius: '8px', width: '80%', maxWidth: '600px'
            }}>
                <h3>פרטי קניה {id}:</h3>
                <table dir="rtl" className="table table-striped">
                    <thead>
                        <tr>
                            <th>קוד פרטי קניה:</th>
                            <th>קוד מוצר:</th>
                            <th>שם מוצר:</th>
                            <th>תמונה:</th>
                            <th>מחיר ליחידה:</th>
                            <th>כמות:</th>
                        </tr>
                    </thead>
                    {bayingDetails.length > 0 ? (
                        <tbody>
                            {bayingDetails.map((x, i) => (
                                <tr key={i}>
                                    <td>{x.bayingDetailsId}</td>
                                    <td>{x.gameId}</td>
                                    <td>{x.gamesName}</td>
                                    <td><img src={`https://localhost:7126/${x.gamesImg}`} style={{ width: '100%', height: '100px' }} alt={x.gamesName} /></td>
                                    <td>{x.gamesPrice}</td>
                                    <td>{x.bayingDetailsAmount}</td>
                                </tr>
                            ))}
                        </tbody>
                    ) : (
                        <tbody>
                            <tr>
                                <td colSpan="6" style={{ textAlign: 'center' }}>פרטי הקנייה לא זמינים כרגע</td>
                            </tr>
                        </tbody>
                    )}
                </table>
                <button onClick={handleClose} style={{ marginTop: '20px' }} className="btn btn-outline-dark">חזור</button>
            </div>
        </div>
    );
};