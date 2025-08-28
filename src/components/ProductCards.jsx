import React from 'react'

function ProductCards({image, title, description, price}) {
    return (
        <div className='m-2'>
            <div class="w-full max-w-sm h-[500px] bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
                <div className='h-[300px] w-[250] flex justify-center'>
                    <img class="p-8 rounded-t-lg" src={image}  alt="product image" />
                </div>
                <div class="px-5 pb-5">
                    <a href="#">
                        <h5 class="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">{title}</h5>
                    </a>
                    <div class="flex items-center mt-2.5 mb-5">
                        <div class="flex overflow-hidden items-center space-x-1 rtl:space-x-reverse">
                            <p>{description}</p>
                        </div>
                    </div>
                    <div class="flex items-center justify-between">
                        <span class="text-3xl font-bold text-gray-900 dark:text-white">${price}</span>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default ProductCards