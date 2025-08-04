import { Route, Routes } from "react-router-dom"
import { Home } from "./home"
import { Login } from "./login"
import { MorDetails } from "./MorDeteils"
import { MorDetailss } from "./MoreDetailss"
import { FinishBuying } from "./finishBuying"
import { Register } from "./register"
import { ManagerCategory } from "./managerCategory"
import { ManagerGames } from "./managerGames"
import { AddGame } from "./AddGame"
import { UpdateGame1 } from "./UpdateGame"
import { UpdateCategory } from "./UpdateCategory"
import { AddCategory } from "./AddCategory"
import { ShopingCarte } from "./ShopingCarte"
import { PrersonalArea } from "./personalArea"
import { ShowBuyingDetails } from "./ShowBuyingDetails"


export const MyRouting=()=>{
    return <div>
        <Routes>
        <Route path="/" element={<Home></Home>}></Route>
            <Route path="home" element={<Home></Home>}>
                <Route path="Deteils/:x" element={<MorDetailss></MorDetailss>}></Route>
            </Route>
            <Route path="login" element={<Login></Login>}></Route>
            
            <Route path="register" element={<Register></Register>}></Route>
            <Route path="managerGames"element={<ManagerGames></ManagerGames>} >
                <Route path="addGame" element={<AddGame></AddGame>}></Route>
                <Route path="updateGame/:id" element={<UpdateGame1></UpdateGame1>}></Route>
            </Route>
            <Route path="managerCategory" element={<ManagerCategory></ManagerCategory>}>
                <Route path="addCategory" element={<AddCategory></AddCategory>}></Route>
                <Route path="updateCategory/:id" element={<UpdateCategory></UpdateCategory>}></Route>
            </Route>
            <Route path="cart" element={<ShopingCarte></ShopingCarte>}>
            </Route>
            <Route path="pay" element={<FinishBuying></FinishBuying>}></Route>
            <Route path="user" element={<PrersonalArea></PrersonalArea>}>
                <Route path="show/:id" element={<ShowBuyingDetails></ShowBuyingDetails>}></Route>
            </Route>
        </Routes>

    </div>
}