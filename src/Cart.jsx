import React from 'react'

function Cart({ allData }) {


    return (









        
            allData.map(result => {
                  return <div key={result.id}>
                      <h2>My name is {result.firstNmae} {result.lastName}</h2>
                      <h2>My color is {result.color} </h2>
                      <h2>My id is {result.id} </h2>
                      <hr></hr>
                  </div>
            })



        //if
        // <div>

        //    { allData.map(result => {
        //       if(result.id>2){
        //           return <div key={result.id}>
        //               <h2>My name is {result.firstNmae} {result.lastName}</h2>
        //               <h2>My color is {result.color} </h2>
        //               <h2>My id is {result.id} </h2>
        //               <hr></hr>
        //           </div>
        //       }else if(result.id == 1){
        //           return(
        //               <div>
        //                   <h1>hii</h1>
        //                   <hr></hr>

        //               </div>
        //           )
        //       }else{
        //           return (
        //               <div>
        //                   <h1>not in range</h1>
        //                   <hr></hr>
        //               </div>
        //           )
        //       }
        //       })}
        // </div>
        // <div>




  //==========
   //  ternary if
  //==========

        // <div>
        //     {
        //         allData.map(result => {
        //             return result.id > 2 ? (
        //                 <div key={result.id}>
        //                     <h2>My name is {result.firstNmae} {result.lastName}</h2>
        //                     <h2>My color is {result.color} </h2>
        //                     <h2>My id is {result.id} </h2>
        //                     <hr></hr>
        //                 </div>
        //             ) : result.id == 1 ? (
        //                 <div>
        //                     <h1>hii</h1>
        //                     <hr></hr>
        //                 </div>
        //             ) : (
        //                 <div>
        //                     <h1>not in range</h1>
        //                     <hr></hr>
        //                     </div>
                        
        //             )
        //         })
        //     }
        // </div>
    )
}

export default Cart
