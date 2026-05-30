 import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import '../Style.css';
import { useNavigate } from 'react-router-dom';

 
 export default function Home({}){
    const navigate=useNavigate();
    return(
        <>
        <Container className='home-bg'>
        <Row className='align-items-center mt-4'>
        <Col className='text-start'>
        <h1>Flowers that</h1>
        <h1> Speaks<span className='dark-pink' >Louder</span></h1>
        <h1>than Words</h1>
        <p className='text-muted fw-bold'>Fresh.Beautiful.Deliverd</p>
        <Button variant="outline-secondary mt-4" onClick={()=>navigate("/store")}>Shop All flowers</Button>
        </Col>
        {/* <Button variant="outline-secondary">Shop more flowers</Button> */}
      </Row>
    </Container>
        </>
    )
}