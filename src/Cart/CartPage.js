import React from 'react'
import Navbar from '../Home/Navbar'
import { CartProvider, useCart } from 'react-use-cart'
import { NavLink } from 'react-router';

function Cart (){
    const {items,updateItemQuantity,removeItem,totalItems,cartTotal,totalUniqueItems,emptyCart,isEmpty}=useCart();

    if(isEmpty){
     return(
       <div className='text-center'>
         <img src='/img/cart.png'></img>
         <h4>Your cart is empty</h4>
       </div>
     )

    }
    return(
      <div>
         <div className='container'>
          <div className='row'>
            <div className='col-md-10 m-auto'>
              <h4 className='text-center'>Detailsof your product {totalUniqueItems}
                <button className='btn btn-danger ' onClick={()=>emptyCart()}>empty all</button>
              </h4>
              <table className='table table-dark text-center'>
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Opreation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((result)=>{
                      return(
                        <tr>
                          <td><img src={result.images[0]} style={{height:"100px"}}></img></td>
                          <td>{result.id}</td>
                          <td>{result.title}</td>
                          <td>{result.quantity}</td>
                          <td>{Math.ceil(result.price *result.quantity)}$</td>
                          <td>
                            <button className='btn btn-warning' onClick={()=>updateItemQuantity(result.id,result.quantity-1)}>-</button>
                            <button className='btn btn-success' onClick={() => updateItemQuantity(result.id, result.quantity + 1)}>+</button>
                            <button className='btn btn-danger' onClick={()=>removeItem(result.id)}>&times;</button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td>tootal</td>
                      <td>----</td>
                      <td>----</td>
                      <td>{totalItems}</td>
                      <td>{Math.ceil(cartTotal)}$</td>
                      <td>
                        <NavLink to="/product" className='btn btn-primary'>Countinue shiping</NavLink>
                      </td>
                    </tr>
                  </tfoot>
              </table>

            </div>
          </div>
         </div>
      </div>
    )
}


function CartPage() {
  return (
    <CartProvider>
      <Navbar/>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <Cart/>
      </CartProvider>
  )
}

export default CartPage
