import axios from "axios";
const url="https://localhost:7126/api/BayingDetailsTblControler/"
export const GetAllBayingDetailsTbl=()=>{
    return axios.get(`${url}GetAllBayingDetails`)
}
export const GetGameDetailsTblById=(id)=>{
    // return axios.get(`${url}GetGameById`,{id})
    return axios.get(`${url}GetGameById?id=${id}`)
} 
export const SaveBuyingDetailsTbl=(id,buyDetails)=>{
    // return axios.get(`${url}GetGameById`,{id})
     return axios.put(`${url}saveBuying/${id}`,buyDetails)
    // return axios.put(`${url}saveBuying?id=${id}`,{id:id,buyDetails:buyDetails})
} 
//https://localhost:7126/api/BayingDetailsTblControler/saveBuying/1060
//saveBuying/1060