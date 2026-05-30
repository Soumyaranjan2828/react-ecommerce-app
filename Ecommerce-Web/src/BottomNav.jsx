import { Navbar,Nav,Container,Button } from "react-bootstrap"
import './Style.css'

function BottomNav(){
    return(
        <>
         <Navbar variant="dark" bg="light mt-2" className="footer">
            <Container fluid>
             <Nav className="me-auto">
            <Nav.Link  className="text-dark" href="#home">advance booking</Nav.Link>
            <Nav.Link className="text-dark" href="#link">Query</Nav.Link>
            <Nav.Link className="text-dark" href='#About'>About</Nav.Link>
            </Nav>
            <Button variant="dark">Exit</Button>
            </Container>
        </Navbar>
        </>
    )
}
export default BottomNav;