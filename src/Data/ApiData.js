import React, { createContext,useState,useEffect } from 'react'
import axios from 'axios';

const apiValue=createContext();
function ApiData({children}) {
    const [text, setText] = useState([]);
    useEffect(() => {
        axios.get("https://dummyjson.com/products")
            .then((mohamed) => {
                setText(mohamed.data.products)
            })

    }, [text])
  return (
      <apiValue.Provider value={text}>
        {children}
      </apiValue.Provider>
  )
}

export { ApiData, apiValue}
