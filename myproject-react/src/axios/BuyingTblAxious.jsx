import axios from "axios";
const url="https://localhost:7126/api/BayingTblControler/"
export const GetAllBayingTbl=()=>{
    return axios.get(`${url}GetAllBaying`)
}
export const GetGameById=(id)=>{
    // return axios.get(`${url}GetGameById`,{id})
    return axios.get(`${url}GetGameById?id=${id}`)
} 
export const SaveBuying=(Custid, sum)=>{
    return axios.put(`${url}SaveBuying/${Custid}?sum=${sum}`);    
} 
//https://localhost:7126/api/BayingTblControler/SaveBuying/101?sum=50
