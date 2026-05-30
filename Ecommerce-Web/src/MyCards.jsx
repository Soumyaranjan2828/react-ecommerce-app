import { Card, Col, Container, Row,Button } from "react-bootstrap";
import flower2 from "./assets/flower2.jpg"
import './Style.css';

function MyCards({addToCart,cartItems}){
console.log(addToCart);
  const Products=[
   {id:1,title:"lily ",image:flower2,price:20},
    {id:3,title:"lotus ",image:flower2,price:40},
     {id:5,title:"Rose ",image:flower2,price:40},
      {id:9,title:"Sunflower",image:flower2,price:50},
      {id:9,title:"Sunflower",image:flower2,price:50},
     {id:9,title:"Sunflower",image:flower2,price:50}
  
  ]
    return(
        <>
        <Container  fluid className="bg-light mt-3 mb-4">
            <Row className="gx-4"> 
              {Products.map((product)=>(
             <Col key={product.id} xs={12} sm={6} md={3} lg={4}>
              <div className="product-cards">
         <img src={product.image} style={{borderTopLeftRadius:"12px",borderTopRightRadius:"12px",
          height:"300px",width:"100%",objectFit:"cover"}} />
          </div>
        <div className="price-btn">
        <h2>₹{product.price}</h2>
        <Button style={{backgroundColor:"#e89ab0"}} onClick={()=>addToCart(product)}>{
          cartItems.find((item)=>item.id===product.id)?
            "Added to Cart":
            "Add to Cart"
        }</Button>
        </div>
         </Col>
              ))}
     </Row>
        </Container>
        </>
    )
}
export default MyCards;