import MyNavbar from "./MyNavbar"
import CartEle from "./CartEle"
// import CartEle from "./CartEle"
import { Outlet } from "react-router-dom"
import BottomNav from "./BottomNav"

function Layout({setShow,show,cartItems,removeButton}){
    return(
        <>
        <MyNavbar setShow={setShow}
        cartItems={cartItems} />
        {show  && <CartEle setShow={setShow}
        cartItems={cartItems}
        removeButton={removeButton} />}
        <Outlet />

        <BottomNav  />
        </>
    )
}

export default Layout;

