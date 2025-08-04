import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AddCustemoreTbl } from "../axios/CustmoreTblAxios";
import mycont from "../myContex";

export const Register = () => {
    const navigate = useNavigate(); 
    const { setRegist } = useContext(mycont);
    const [obj, setObj] = useState({
        custId: 0,
        custName: "",
        custPass: "",
        custCreditDetails: ""
    });

    const add = async () => {
        if (obj.custCreditDetails.length !== 16) {
            alert("בעיה בכרטיס האשראי");
            return;
        }

        const response = await AddCustemoreTbl(obj);
        if (response.data) {
            alert("נרשמת בהצלחה ☺️");
            setRegist(true);
        } else {
            alert("הרישום נכשל");
            setRegist(false);
        }
        navigate("/home");
    };

    return (
        <div className="container mt-5 d-flex justify-content-center">
            <div className="card" style={{ width: '400px' }}>
                <div className="card-body">
                    <div className="mb-3 mt-3">
                        <label htmlFor="custName" className="form-label">שם:</label>
                        <input 
                            className="form-control" 
                            placeholder="שם" 
                            type="text" 
                            onBlur={(e) => setObj({...obj, custName: e.target.value})} 
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="custPass" className="form-label">תעודת זהות:</label>
                        <input 
                            className="form-control" 
                            placeholder="תעודת זהות" 
                            type="password" 
                            onBlur={(e) => setObj({...obj, custPass: e.target.value})} 
                        />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="custCreditDetails" className="form-label">פרטי אשראי:</label>
                        <input 
                            className="form-control" 
                            placeholder="פרטי אשראי" 
                            type="text" 
                            onBlur={(e) => setObj({...obj, custCreditDetails: e.target.value})} 
                        />
                    </div>
                    <div style={{textAlign:"center"}}>
                        <button 
                            type="button" 
                            className="btn btn-primary" 
                            onClick={add}
                        >
                            שלח
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};