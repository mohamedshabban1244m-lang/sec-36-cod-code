import React, { useEffect, useState } from 'react'
import Navbar from '../Home/Navbar'
import { useParams } from 'react-router'
import axios from 'axios';
import { NavLink } from 'react-router';
function DetalisPage() {
    const { id } = useParams();
    const [text, setText] = useState([]);
    useEffect(() => {
        axios.get(`https://dummyjson.com/products/${id}`)
            .then((mohamed) => {
                setText(mohamed.data)
            })

    }, [text])
    return (
        <div>
            <Navbar />
            <br></br>
            <br></br>
            <br></br>
            <div className='container'>
                {text.length == 0 ? null :
                    (
                        <div className='row'>
                            <div className='col-md-6'>
                                <img src={text.images[0]} className='w-100' />

                            </div>
                            <div className='col-md-6 mt-5 pt-5 text-center'>
                                <h4 className='mt-3'>Name:{text.title}</h4>
                                <h6 className='mt-3'>Brand:{text.brand}$</h6>
                                <h6 className='mt-3'>Category:{text.category}$</h6>
                                <h6 className='mt-3'>Stocks:{text.stock}</h6>
                                <h6 className='mt-3'>Discount:{text.discountPercentage}%</h6>
                                <h6 className='mt-3'>Rating:{text.rating} of 5</h6>
                                <h6 className='mt-3'>Price:{text.price} $</h6>
                                <h6 className='mt-3'>ID:{text.id} $</h6>
                                <NavLink to='/product' className='btn btn-dark form-control'>Contain Showping</NavLink>


                            </div>

                        </div>
                    )}

            </div>

        </div>
    )
}

export default DetalisPage



// import React, { useEffect, useState } from 'react'
// import Navbar from '../Home/Navbar'
// import { useParams } from 'react-router'
// import axios from 'axios';
// import { NavLink } from 'react-router';
// function DetalisPage() {
//     const { id } = useParams();
//     const [text, setText] = useState([]);
//     useEffect(() => {
//         axios.get("https://dummyjson.com/products")
//             .then((mohamed) => {
//                 setText(mohamed.data.products)
//             })

//     }, [text])
//     return (
//         <div>
//             <Navbar />
//             <br></br>
//             <br></br>
//             <br></br>
//             <div className='container'>
//                 {text.length == 0 ? null :
//                     (
//                         <div className='row'>
//                             <div className='col-md-6'>
//                                 <img src={text[id - 1].images[0]} className='w-100' />

//                             </div>
//                             <div className='col-md-6 mt-5 pt-5 text-center'>
//                                 <h4 className='mt-3'>Name:{text[id - 1].title}</h4>
//                                 <h6 className='mt-3'>Brand:{text[id - 1].brand}$</h6>
//                                 <h6 className='mt-3'>Category:{text[id - 1].category}$</h6>
//                                 <h6 className='mt-3'>Stocks:{text[id - 1].stock}</h6>
//                                 <h6 className='mt-3'>Discount:{text[id - 1].discountPercentage}%</h6>
//                                 <h6 className='mt-3'>Rating:{text[id - 1].rating} of 5</h6>
//                                 <h6 className='mt-3'>Price:{text[id - 1].price} $</h6>
//                                 <h6 className='mt-3'>ID:{text[id - 1].id} $</h6>
//                                 <NavLink to='/product' className='btn btn-dark form-control'>Contain Showping</NavLink>


//                             </div>

//                         </div>
//                     )}

//             </div>

//         </div>
//     )
// }

// export default DetalisPage
