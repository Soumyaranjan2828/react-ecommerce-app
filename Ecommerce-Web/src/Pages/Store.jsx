import MyCards from "../MyCards";
import Head from "../Head";
import pink from '../assets/pink.jpg'

function Store({addToCart,cartItems}){
    const images=[pink,pink,pink,pink,pink,pink,pink,pink,pink]
    return(
        <>
        <Head images={images}/>
        <MyCards addToCart={addToCart} cartItems={cartItems} />
        </>
    )
}
export default Store;