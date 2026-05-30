import { Container } from "react-bootstrap";
import Stack from 'react-bootstrap/Stack';
import pink from './assets/pink.jpg';
import './Style.css';
import { useEffect, useRef, useState } from "react";
import Button from 'react-bootstrap/Button';

function Head({images}){
    const[atStart,setAtStart]=useState(true);
    const[atEnd,setAtEnd]=useState(false);
    const scrollRef=useRef();
    const scrollLeft=()=>{
         const width=scrollRef.current.clientWidth;
        scrollRef.current.scrollBy({left:-width/4,behavior:"smooth"})
    }
    const scrollRight=()=>{
        const width=scrollRef.current.clientWidth;
        scrollRef.current.scrollBy({left:width/4,behavior:"smooth"})
    }
    useEffect(()=>{
        const el=scrollRef.current;
        const handleScroll=()=>{
        setAtStart(el.scrollLeft===0);
        setAtEnd(
            Math.ceil(el.scrollLeft+el.clientWidth)>=el.scrollWidth
        );
    };
    el.addEventListener("scroll",handleScroll);
    return ()=>el.removeEventListener("scroll",handleScroll);
    },[])
    return(
        <>
    <Container fluid className="mt-2  p-2 wrapper">
     {!atStart && <button  className="arrow-btn arrow-btn-left"onClick={scrollLeft}>{'<'}</button>}
     <div className="scroll-bar" ref={scrollRef}>
    {images.map((imag,index)=>(
     <div className="slide" key={index}>
     <img src={imag} alt=""></img>
     </div>
    ))}
    </div>
    {!atEnd && <button className="arrow-btn arrow-btn-right" onClick={scrollRight}>{'>'}</button>}
        </Container>
        </>
    )
}
export default Head;