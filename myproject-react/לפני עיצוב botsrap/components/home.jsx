import { useContext, useEffect } from "react"
import { useState } from "react"
import { GetAllGames } from "../axios/GameTblAxios"
import mycont from "../myContex"
import { Link, Outlet } from "react-router-dom"

export const Home = () => {

  const carte = useContext(mycont).shopingCart
  const setCarte = useContext(mycont).setShopingCart

  //const [item,setItem]=useState({})
  const obj = ({
    gamesID: 0,
    gamesName: "",
    amount: 1,
    price: 0,
    totalPrice: 0
  })
  const AddToCart = (x) => {
debugger
let s=carte.find(y=>y.gamesID==x.gamesId)
if(s==null){
    obj.gamesID = x.gamesId
    obj.gamesName = x.gamesName
    obj.amount = 1
    obj.price = x.gamesPrice
    obj.totalPrice = obj.price * obj.amount

    setCarte([...carte, obj])
    //setCarte(r=>r.concat(obj))
  }
  else{
    s.amount=s.amount+1
    s.totalPrice=s.price*s.amount
  }
  }
  const doSomthing = async () => {
    if (list.length == 0) {
      let y = (await GetAllGames()).data;
      setList(y)
    }

  }
  const [list, setList] = useState([])
  useEffect(() => {
    doSomthing()
  }, [])
  const [price, setPrice] = useState()
  return <div className="container">
    <h1>Games</h1>
    <div className="row g-3">
      {list.map((x, i) => (
        <div key={i} className="col-sm-6 col-md-4 col-lg-3">
          <div className="card h-100 shadow-sm" style={{ width: "100%" }}>
            <div className="card-body d-flex flex-column justify-content-between">
              <h4 className="card-title">{x.gamesName}</h4>
              <p className="card-text">מחיר: {x.gamesPrice}$</p>
              <div>
                {/* <Link to={`/home/show/${x.gameId}`} className="btn btn-outline-info w-100 mb-2">Information</Link> */}
                <Link to={`Deteils/${x.gamesId}`} className="btn btn-outline-warning w-100 mb-2">פרטים נוספים</Link>
                
                {/* //אני חייבת את הניתוב המלא ויש בנות שלא  */}
                {/* <Link to={`/moreProduct/${x.gameId}`} className="btn btn-outline-info w-100 mb-2">Information</Link> */}
                <button className="btn btn btn-outline-info w-100" onClick={() => AddToCart(x)}>הוסף לסל</button>

              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
    
    <Outlet></Outlet>
  </div>
}