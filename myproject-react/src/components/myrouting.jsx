import { Route, Routes } from "react-router-dom";
import { Home } from "./home";
import { Login } from "./login";
import { MorDetails } from "./MorDeteils";
import { MorDetailss } from "./MoreDetailss";
import { FinishBuying } from "./finishBuying";
import { Register } from "./register";
import { ManagerCategory } from "./managerCategory";
import { ManagerGames } from "./managerGames";
import { AddGame } from "./AddGame";
import { UpdateGame1 } from "./UpdateGame";
import { UpdateCategory } from "./UpdateCategory";
import { AddCategory } from "./AddCategory";
import { ShopingCarte } from "./ShopingCarte";
import { PrersonalArea } from "./personalArea";
import { ShowBuyingDetails } from "./ShowBuyingDetails";

export const MyRouting = () => {
    return (
        <div>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="home" element={<Home />}>
                    <Route path="Deteils/:x" element={<MorDetailss />} />
                </Route>
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
                <Route path="managerGames" element={<ManagerGames />}>
                    <Route path="addGame" element={<AddGame />} />
                    <Route path="updateGame/:id" element={<UpdateGame1 />} />
                </Route>
                <Route path="managerCategory" element={<ManagerCategory />}>
                    <Route path="addCategory" element={<AddCategory />} />
                    <Route path="updateCategory/:id" element={<UpdateCategory />} />
                </Route>
                <Route path="cart" element={<ShopingCarte />} />
                <Route path="pay" element={<FinishBuying />} />
                <Route path="user" element={<PrersonalArea />}>
                    <Route path="show/:id" element={<ShowBuyingDetails />} />
                </Route>
            </Routes>
        </div>
    );
};