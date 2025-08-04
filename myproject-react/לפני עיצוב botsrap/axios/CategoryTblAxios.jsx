import axios from "axios";
const url="https://localhost:7126/api/CategoryTblControler/"
export const GetCategoryTbl=()=>{
    return axios.get(`${url}GetCategoryTbl`)
}
export const GetCategoryTblByID=(id)=>{
    return axios.get(`${url}GetCategoryTblById?id=${id}`)
}
export const AddCategoryTbl=(obj)=>{
    return axios.put(`${url}AddCategoryTbl`,obj)
}
export const UpdateCategoryTbl=(id,obj)=>{
    return axios.post(`${url}UpdateCategoryTbl/${id}`,obj)
}
export const DeleteCategoryTbl=(id)=>{
    return axios.delete(`${url}DeleteCategoryTbl?id=${id}`)
}