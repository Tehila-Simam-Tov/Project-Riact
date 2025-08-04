import axios from "axios";
const url="https://localhost:7126/api/GamesTbl/"
export const GetAllGames=()=>{
    return axios.get(`${url}GetAllGames`)
}
export const GetGameById=(id)=>{
    // return axios.get(`${url}GetGameById`,{id})
    return axios.get(`${url}GetGameById?id=${id}`)
    
}
export const GetGameByCategory=(category)=>{
    return axios.get(`${url}GetGameByCategory?categoryId=${category}`)
    
}
export const Add=(obj)=>{
    return axios.put(`${url}AddGame`,obj)
}
export const UpdateGame=(id,obj)=>{
    return axios.post(`${url}UpdateGame/${id}`,obj)
}
export const DeleteGame=(id)=>{
    return axios.delete(`${url}RemoveGame?id=${id}`)
}
export const UpdateAmount=(amountAbsent)=>{
    return axios.post(`${url}UpdateAmount`,amountAbsent)
}
//https://localhost:7126/api/GamesTbl/UpdateAmount/13?amountAbsent=0
//https://localhost:7126/api/GamesTbl/UpdateAmount