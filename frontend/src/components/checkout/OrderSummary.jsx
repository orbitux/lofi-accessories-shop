'use client'
import { getCarts } from '@/api/carts'
import { getProductImages } from '@/api/product'
import { LoaderCircle, Package, ShoppingBag } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import PaymentMethod from './PaymentMethod'

const OrderSummary = ({ paymentMethod, onPaymentMethodChange, shippingData }) => {
    const [items, setItems] = useState([])
    const [images, setImages] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)

    useEffect(() => {
        const getProductsCheckout = async () => {
            try {
                setLoading(true)
                setError(false)
                const [itemRes, imageRes] = await Promise.all([
                    getCarts(),
                    getProductImages()
                ])
                setItems(itemRes)
                setImages(imageRes)
            } catch (error) {
                console.error('Checkout products error:', error)
                setError(true)
            } finally {
                setLoading(false)
            }
        }
        getProductsCheckout()
    }, [])
    return (
        <section className='container mx-auto mb-12 mt-10'>
            <div className='mb-7'>
                <span className='text-xs tracking-widest text-mauve-500'>
                    سفارش شما
                </span>
                <h2 className='mt-2 text-xl font-semibold text-gray-800'>
                    بررسی سفارش های شما
                </h2>
                <p className='mt-2 text-sm text-gray-500'>
                    محصولات انتخاب شده را پیش از ثبت سفارش بررسی کنید
                </p>
            </div>
            <div className='grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]'>
                <div className='flex flex-col gap-4'>
                    {loading ? (
                        <div className='flex min-h-48 items-center justify-center rounded-xl border border-mauve-200'>
                            <div className='flex items-center gap-3 text-sm text-gray-500'>
                                <LoaderCircle className='animate-spin' size={20} />
                                در حال دریافت اطلاعات سفارش...
                            </div>
                        </div>
                    ) : error ? (
                        <div className='flex min-h-48 flex-col items-center justify-center gap-3 rounded-xl border border-red-200 p-5 text-center'>
                            <Package size={32} className='text-red-400' />
                            <p className='text-sm text-gray-600'>دریافت اطلاعات با مشکل مواجه شده.</p>
                            <button type='button' onClick={() => window.location.reload()}
                                className='text-sm font-medium text-mauve-600 hover:underline'
                            >
                                تلاش مجدد
                            </button>
                        </div>
                    ) : items.length === 0 ? (
                        <div className='flex min-h-56 flex-col items-center justify-center gap-3 rounded-xl border border-mauve-200 p-6 text-center'>
                            <ShoppingBag size={38} className='text-mauve-400' />
                            <h3 className='font-semibold text-gray-700'>سبد خرید شما خالی است</h3>
                            <p className='text-sm text-gray-500'>
                                برای تکمیل سفارش ابتدا محصولی به سبد خرید اضافه کنید
                            </p>
                        </div>
                    ) : (
                        items.map(item => {
                            const imageData = images.find(
                                image => image.product_id === item.product_id
                            )
                            return (
                                <div key={item.id}
                                    className='flex flex-col gap-4 rounded-xl border border-mauve-200 bg-white p-4 sm:flex-row sm:items-center'
                                >
                                    <div className='flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-mauve-50'>
                                        {imageData?.image_url ? (
                                            <img src={imageData.image_url} alt={imageData.alt_text || item.product_name}
                                                className='h-full w-full object-contain'
                                            />
                                        ) : (
                                            <Package size={30} className='text-mauve-300' />
                                        )}
                                    </div>
                                    <div className='flex flex-1 flex-col gap-3'>
                                        <h3 className='font-semibold text-gray-800'>{item.product_name}</h3>
                                        <div className='flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500'>
                                            <span>
                                                رنگ : {item.color}
                                            </span>
                                            <span>
                                                تعداد : {item.quantity.toLocaleString('fa-IR')}
                                            </span>
                                        </div>
                                        <div className='flex items-center justify-between border-t border-mauve-100 pt-3 sm:border-0 sm:pt-0'>
                                            <span className='text-xs text-gray-500'>قیمت واحد</span>
                                            <span className='text-sm font-medium text-gray-700'>
                                                {Number(item.price).toLocaleString('fa-IR')}تومان
                                            </span>
                                        </div>
                                    </div>
                                    <div className='flex items-center justify-between borde-t border-mauve-100 pt-3 sm:min-w-36 sm:flex-col sm:items-end sm:justify-center sm:border-0 sm:pt-0'>
                                        <span className='text-xs text-gray-500'>جمع محصول</span>
                                        <span className='font-bold text-mauve-700'>{Number(item.subtotal).toLocaleString('fa-IR')} تومان</span>
                                    </div>
                                </div>
                            )
                        })
                    )}
                </div>
                <PaymentMethod items={items} paymentMethod={paymentMethod} onPaymentMethodChange={onPaymentMethodChange} shippingData={shippingData} />
            </div>
        </section>
    )
}

export default OrderSummary