
import { useContext, useEffect, useState } from "react";
import { GetAllBayingTbl } from "../axios/BuyingTblAxious";
import mycont from "../myContex";
import { GetCustemoreTbl } from "../axios/CustmoreTblAxios";
import { Outlet, Link } from "react-router-dom";

export const PrersonalArea = () => {
    let user = useContext(mycont).curent;

    const doSomthing = async () => {
        if (listBayingTbl.length === 0) {
            let y = (await GetAllBayingTbl()).data;
            setListBayingTbl(y);
        }
        if (listCustemoreTbl.length === 0) {
            let F = (await GetCustemoreTbl()).data;
            setListCustemoreTbl(F);
        }
    };

    const [listBayingTbl, setListBayingTbl] = useState([]);
    const [listCustemoreTbl, setListCustemoreTbl] = useState([]);

    useEffect(() => {
        doSomthing();
    }, []);

    let find1 = listCustemoreTbl.find(x => x.custPass === user.password);
    let custID = [];
    if (find1 != null) {
        custID = listBayingTbl.filter(y => y.custId === find1.custId);
    }

    return (
        <div className="container mt-5">
            <h2 className="text-center mb-4">המרכז האישי שלי</h2>
            <table className="table table-striped table-hover">
                <thead>
                    <tr>
                        <th>קוד קניה</th>
                        <th>תאריך</th>
                        <th>סכום סופי</th>
                        <th>פרטי קניה</th>
                    </tr>
                </thead>
                <tbody>
                    {custID.map((x, i) => (
                        <tr key={i}>
                            <td>{x.bayingId}</td>
                            <td>{x.bayingDate}</td>
                            <td>{x.bayingPrice}</td>
                            <td>
                                <Link className="nav-link active" to={`show/${x.bayingId}`}>פרטים</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <Outlet />
        </div>
    );
};