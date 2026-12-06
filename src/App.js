import React from 'react'
import Navbar from './Home/Navbar'
import Header from './Home/Header'
import About from './Home/About'
import Device from './Home/Device'
import Age from './Home/Age'
import Download from './Home/Download'
import Ap from './Home/Ap'
import Footer from './Home/Footer'
import Cart from './Cart'
import { CartProvider } from 'react-use-cart'
function App() {

  const post =[
    {
      id:1,
      firstNmae:"mohamed",
      lastName:"shabban",
      color:"black",
    },
    {
      id: 2,
      firstNmae: "ahmed",
      lastName: "ashraf",
      color: "white",
    }, {
      id: 3,
      firstNmae: "mohamed",
      lastName: "rabie",
      color: "red",
    }, {
      id: 4,
      firstNmae: "moaz",
      lastName: "adel",
      color: "blue",
    },
  ]

  return (
    
    <CartProvider>
      <Navbar/>
      <Header/>
      <About/>
      <Device/>
      <Age/>
      <Download/>
      <Ap/>
      <Footer />
      <Cart allData={post}/>
        
    </CartProvider>
  )
}

export default App
