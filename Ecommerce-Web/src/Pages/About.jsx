import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import '../Style.css';


export default function About(){
    return(
        <>
     <Container className='about-bg'>
      <Row className='mt-4'>
        <Col className='text-start'>
        <p className='feeling'>Crossing Republik,Ghaziabad</p>
        <h1>More than</h1>
        <h1>flowers -</h1>
        <h1>We deliver <span className='feeling'>feelings</span></h1>
        <p className='text-muted'>Every bouqet we craft carries a piece of our heart we started</p>
        <p className='text-muted'>small,with a single cart and a dream-and today we are most loved florist</p>
        </Col>
      </Row>
    </Container>
        </>
    )
}