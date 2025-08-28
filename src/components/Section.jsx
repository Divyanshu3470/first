import React from 'react'
import Products from '../pages/products'
import { data } from '../assets/assets';
import ProductCards from '../components/ProductCards';

function Section() {
  return (
    <div className='grid grid-cols-[250px_auto] grid-rows-[120px_auto] h-screen'>
        <div className="flex items-end text-[20px] font-semibold w-[100vw] h-[120px] border-b border-gray-300">
            <h1 className='m-5'>FILTERS</h1> <hr />
        </div>
        <div className="w-[100%] h-[120px] flex justify-end items-end">
            <select name="" id="" className='py-2 px-4 border-gray-300 border-2 mb-4'>
                <option value="">Sort by: Recommended</option>
                <option value="">Price: High to Low</option>
                <option value="">Price: Low to High</option>
            </select>
        </div>
        <div className="mx-4 border-r border-gray-300 py-4">
                <input type="checkbox" name="mens" id="mens" className='my-3'/>Men's Clothing <br />
                <input type="checkbox" name="womens" id="womens" className='my-3'/>Women's Clothing <br />
                <input type="checkbox" name="kids" id="kids" className='my-3'/>Kid's Clothing <br />
                <input type="checkbox" name="home" id="home" className='my-3'/>Home Appliances <br />
                <input type="checkbox" name="beauty" id="beauty" className='my-3'/>Beauty Creams <br />
                <input type="checkbox" name="genz" id="genz" className='my-3'/>Genz Clothing <br />
                <input type="checkbox" name="studio" id="studio" className='my-3'/>Studio Accessories <br />
        </div>
        <div className="p-4 overflow-y-auto ">
            <Products/>
        </div>
    </div>
  )
}

export default Section