import { useState } from 'react'
// import './App.css'
import MyNavbar from './MyNavbar'
import Head from './Head'
import MyCards from './MyCards'
import BottomNav from './BottomNav'
import CartEle from './CartEle'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Store from './Pages/Store'
import Layout from './Layout'

function App() {
  const[show,setShow]=useState(false);
  const[cartItems,setCartItems]=useState([]);
  const[remove,setRemove]=useState("");
  const[update,setUpdate]=useState(0);
  const addToCart=(product)=>{
     const exist=cartItems.find((item)=>item.id===product.id);
     if(exist){
      setCartItems((prev)=>
      prev.map((item=>
        item.id===product.id?
        {...item,quantity:item.quantity+1}
        :item
      )))
    }else{
      setCartItems((prev)=>[...prev,{...product,quantity:1}])
    }
  }
   
  const removeButton=(id)=>{
   const updateItem= cartItems.filter((item)=>item.id!==id);
   setCartItems(updateItem);
  }
  const router=createBrowserRouter([
  {path:'/',element:(
    <Layout
    setShow={setShow}
    show={show}
    cartItems={cartItems}
    removeButton={removeButton}
    />
  ),children:[
 {path:'/', element:<Home  addToCart={addToCart} cartItems={cartItems}/>},
 {path:'/about', element:<About />},
 {path:'/store',element:<Store addToCart={addToCart} cartItems={cartItems}/>}
  ]
},
])
  
  return (
    <>
     <RouterProvider router={router} />;
           
    </>
  )
}

export default App
