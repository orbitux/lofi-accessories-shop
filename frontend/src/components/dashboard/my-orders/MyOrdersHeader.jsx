import React from 'react'
import RecentOrders from '../RecentOrders'
import MyAllOrders from './MyAllOrders'

const MyOrdersHeader = () => {
    return (
        <div className='space-y-6'>
            <div>
                <h1 className='text-2xl font-bold text-gray-800 md:text-3xl'>
                    سفارش های من
                </h1>
                <p className='mt-2 text-sm leading-6 text-gray-500'>
                    در این بخش میتوانید سفارش های خودرا مشاهده و پیگیری کنید
                </p>
            </div>
            <MyAllOrders />
        </div>
    )
}

export default MyOrdersHeader