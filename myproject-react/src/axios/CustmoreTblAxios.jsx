import axios from "axios";
const url="https://localhost:7126/api/CustemersTblControler/"
export const GetCustemoreTbl=()=>{
    return axios.get(`${url}GetAllCustemers`)
}
// export const GetCategoryTblByID=(id)=>{
//     return axios.get(`${url}GetCategoryTblById?id=${id}`)
// }
export const AddCustemoreTbl=(obj)=>{
    return axios.put(`${url}AddCustemer`,obj)
}
// export const UpdateCategoryTbl=(id,obj)=>{
//     return axios.post(`${url}UpdateCategoryTbl?id=${id}`,obj)
// }
// export const DeleteCategoryTbl=(id)=>{
//     return axios.delete(`${url}DeleteCategoryTbl?id=${id}`)
// }