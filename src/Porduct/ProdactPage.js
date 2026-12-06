import React, {  useContext, useState } from 'react'
import Navbar from '../Home/Navbar'
// import axios from 'axios';
import { NavLink } from 'react-router';
import { apiValue } from '../Data/ApiData';
import { CartProvider, useCart } from 'react-use-cart';



function Page(){
    const [search, setSearch] = useState(0);
    const getValue = (e) => {
        setSearch(e.target.value)
    }
    const data = useContext(apiValue)
     const {addItem}=useCart()
    return(

        <div className='container'>
            <div className='row'>

                <div className='col-md-10 m-auto'>
                    <input onChange={getValue} type='text' className='form-control' placeholder="Search.." />
                </div>
                {
                    data.map(item => {
                        return search == 0 ? (
                            <div className='col-md-4 text-center' key={item.id}>
                                <img src={item.images[0]} className='w-100'
                                    alt={item.title}
                                />
                                <h5>Name:{item.title}</h5>
                                <h6>Price:{item.price}$</h6>
                                <h6>Id:{item.id}</h6>
                                <NavLink to={`/details/${item.id}`} className="btn btn-dark form-control"><i class="fa-solid fa-eye mr-2"></i>Details</NavLink>
                                <button
                                    onClick={() => addItem(item)}
                                    className="btn btn-dark w-100 mt-2"
                                >
                                    <i className="fa-solid fa-cart-shopping me-2"></i>
                                    Add to Cart
                                </button>
                            </div>
                        ) : item.id == search || item.title.toLowerCase().includes(search.toLowerCase()) ?
                            (
                                <div className='col-md-4 text-center' key={item.id}>
                                    <img src={item.images[0]} className='w-100'
                                        alt={item.title}
                                    />
                                    <h5>Name:{item.title}</h5>
                                    <h6>Price:{item.price}$</h6>
                                    <h6>Id:{item.id}</h6>
                                </div>
                            ) : null

                    })
                }
            </div>
        </div>
    )


}


function ProdactPage() {


    return (
        <CartProvider>
            <Navbar />
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <Page/>


          

        </CartProvider>
    )
}
// {function ProdactPage() {

//     // const [search,setSearch]=useState(0);
//     // const getValue= (e)=>{
//     //      setSearch(e.target.value)
//     // }
//    {/* const [text, setText] = useState([]);
//     useEffect(() => {
//         axios.get("https://dummyjson.com/products")
//             .then((mohamed) => {
//                 setText(mohamed.data.products)
//             })

//     },[text])*/}

// //    const data =useContext(apiValue)


//     return (
//         <div>
//             <Navbar />
//             <br></br>
//             <br></br>
//             <br></br>
//             <br></br>
//             <br></br>
//             <br></br>


          
//             {/* <div className='container'>
//                 <div className='row'>

//                     <div className='col-md-10 m-auto'>
//                         <input onChange={getValue} type='text' className='form-control' placeholder="Search.."/>
//                     </div>
//                     {
//                         data.map(item => {
//                             return search==0? (
//                                     <div className='col-md-4 text-center' key={item.id}>
//                                         <img src={item.images[0]} className='w-100'
//                                             alt={item.title}
//                                         />
//                                         <h5>Name:{item.title}</h5>
//                                         <h6>Price:{item.price}$</h6>
//                                         <h6>Id:{item.id}</h6>
//                                     <NavLink to={`/details/${item.id}`} className="btn btn-dark form-control"><i class="fa-solid fa-eye mr-2"></i>Details</NavLink>
//                                     </div>
//                             ) : item.id == search || item.title.toLowerCase().includes(search.toLowerCase()) ?
//                                 (
//                                     <div className='col-md-4 text-center' key={item.id}>
//                                         <img src={item.images[0]} className='w-100'
//                                             alt={item.title}
//                                         />
//                                         <h5>Name:{item.title}</h5>
//                                         <h6>Price:{item.price}$</h6>
//                                         <h6>Id:{item.id}</h6>
//                                     </div> 
//                                 ):null
                            
//                         })
//                     }
//                     </div>
//             </div> */}

//         </CartProvider>
//     )
// }}
export default ProdactPage
