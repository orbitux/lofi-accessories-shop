import { ShoppingBag } from 'lucide-react'
import React from 'react'

const CheckoutHeader = () => {
    return (
        <header className='relative flex flex-col items-center pt-12 pb-8 text-center'>
            <div className='mb-4 flex items-center gap-2 rounded-full border border-mauve-200 bg-mauve-50 px-4 py-2'>
                <ShoppingBag size={15} className='text-mauve-600' />
                <span className='text-xs font-medium tracking-[0.2em] text-mauve-600'>
                    LOFI CHECKOUT
                </span>
            </div>
            <h1 className='text-2xl font-bold text-gray-800 md:text-3xl'>
                تکمیل سفارش
            </h1>
            <p className='mt-3 max-w-md text-sm leading-7 text-gray-500'>
                فقط چند قدم تا دریافت اکسسوری مورد علاقه‌ات باقی مانده است.
                اطلاعات سفارش و روش پرداخت را بررسی کن.
            </p>
            <div className='mt-7 h-px w-24 bg-linear-to-r from-transparent via-mauve-400 to-transparent' />
        </header>
    )
}

export default CheckoutHeader