import { useState } from 'react';
import {Container, Navbar,Nav,Button,Badge} from 'react-bootstrap';
import CartEle from './CartEle';
import {Link} from "react-router-dom";
function MyNavbar({setShow,cartItems}){
    return(
        <>
        <Navbar variant='dark'bg='dark'>
            <Container>
             <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/store">Store</Nav.Link>
            <Nav.Link as={Link} to="/about">About</Nav.Link>
            </Nav>
            <Button onClick={()=>{setShow(true)}} variant="dark">Cart<Badge bg="info">{cartItems.length}</Badge></Button>
            </Container>
        </Navbar>
        </>
    )
}
export default MyNavbar;