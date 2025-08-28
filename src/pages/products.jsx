import React, { useEffect, useState } from 'react'
import { data } from '../assets/assets.js';
import ProductCards from '../components/ProductCards';

function Products() {
    const [product, setProduct] = useState([]);
    useEffect(()=>{
        setProduct(data.slice(0,18));
    },[data])
  return (
    <div className="flex flex-wrap justify-center items-center">
        {
            product.map(i => (
                <ProductCards image={i.image} title={i.title} description={i.description} price={i.price}/>
            ))
        }

    </div>
  )
}

export default Products