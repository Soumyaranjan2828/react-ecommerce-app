
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { Stack,Badge,Button } from 'react-bootstrap';
import './Style.css';


function CartEle({cartItems,setShow,removeButton}){
  const reducer=()=>{
     return cartItems.reduce((sum,item)=>{
      return sum+item.price*item.quantity;
    },0)
  }
    return(
        <>
        <Offcanvas show={true} onHide={()=>setShow(false)} placement='end'>
        <Offcanvas.Header closeButton>
          {/* <Offcanvas.Title>Offcanvas</Offcanvas.Title> */}
        </Offcanvas.Header>
        <Offcanvas.Body>
            {cartItems.length===0?(
            <h3>Cart is Empty</h3>
          ):(
            <Stack gap={3}>
              {cartItems.map((item)=>(
              <Stack direction='horizontal' key={item.id} className='border-bottom pb-3 align-items-center'>
              <img src={item.image}
              style={{width:"70px",borderRadius:"8px"}}
              />
              <div className='flex-grow-1 m-2'>
                <h5 className='mb-1'>{item.title}</h5>
                <span>₹{item.price}</span>
              </div>
              <Badge bg="secondary">{item.quantity}</Badge>
              <Button variant="light">+</Button>
              <Button variant="light">-</Button>
              <Button onClick={()=>removeButton(item.id)} className='m-2' variant="outline-secondary">Remove</Button>
              </Stack>
             ))}
              </Stack>
            )}
            <h2 className='total'>{cartItems.length!==0 && `Total Price:₹${reducer()}`}</h2>
        </Offcanvas.Body>
      </Offcanvas>
        </>
    );
}
export default CartEle;