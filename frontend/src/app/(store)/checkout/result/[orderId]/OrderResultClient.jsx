'use client'
import { getOrderById } from '@/api/orders'
import { CheckIcon } from 'lucide-react'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

const OrderResultClient = ({ orderId }) => {
    const [order, setOrder] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const data = await getOrderById(orderId)
                setOrder(data)
            } catch (error) {
                setError(error.response?.data?.message || 'دریافت اطلاعات سفارش با خطا مواجه شد ')
            } finally {
                setLoading(false)
            }
        }
        fetchOrder()
    }, [orderId])
    if (loading) {
        return (
            <main className='flex min-h-screen items-center justify-center'>
                <p>در حال دریافت اطلاعات سفارش...</p>
            </main>
        )
    }
    if (error || !order) {
        return (
            <main className='flex min-h-screen flex-col items-center justify-center gap-4 px-4'>
                <p className='text-red-600'>
                    {error || 'سفارش پیدا نشد'}
                </p>
                <Link href={'/products'} className='underline'>
                    بازگشت به فروشگاه
                </Link>
            </main>
        )
    }
    const formatPrice = (price) =>
        new Intl.NumberFormat('fa-IR').format(price) + 'تومان'

    return (
        <main className='min-h-screen bg-[#fcfafb] px-4 py-12'>
            <div className='mx-auto max-w-2xl rounded-2xl border bg-white p-6 shadow-sm sm:p-8'>
                <div className='text-center'>
                    <div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-3xl'>
                        <CheckIcon />
                    </div>
                    <h1 className='text-2xl font-bold'>
                        سفارش شما ثبت شد
                    </h1>
                    <p className='mt-3 text-muted-foreground'>
                        سفارش شما ثبت شده و در انتظار پرداخت است
                    </p>
                </div>
                <div className='mt-8 space-y-4 rounded-xl bg-gray-50 p-4'>
                    <div className='flex justify-between gap-4'>
                        <span>شماره سفارش</span>
                        <span className='fa-num'>{order.id}</span>
                    </div>
                    <div className='flex justify-between gap-4'>
                        <span>وضعیت سفارش</span>
                        <span>{order.status}</span>
                    </div>
                    <div className='flex justify-between gap-4'>
                        <span>وضعیت پرداخت</span>
                        <span>{order.payment_status}</span>
                    </div>
                    <div className='flex justify-between gap-4'>
                        <span>روش پرداخت</span>
                        <span>{order.payment_method}</span>
                    </div>
                    <div className='flex justify-between gap-4'>
                        <span>مبلغ محصولات</span>
                        <span>{formatPrice(order.subtotal_amount)}</span>
                    </div>
                    <div className='flex justify-between gap-4'>
                        <span>هزینه ارسال</span>
                        <span>{formatPrice(order.shipping_amount)}</span>
                    </div>
                    <div className='flex justify-between gap-4'>
                        <span>مبلغ نهایی</span>
                        <span>{formatPrice(order.total_amount)}</span>
                    </div>
                </div>
                <h2 className='mt-8 text-lg font-semibold'>محصولات سفارش</h2>
                <div className='mt-4 space-y-3'>
                    {order.items.map(item => (
                        <div key={item.id}
                            className='flex items-center justify-between gap-4 rounded-xl border p-4'
                        >
                            <div>
                                <div className='flex items-center gap-2'>
                                    <img src={item.image_url} alt={item.product_name} className='w-20 h-20 rounded' />
                                    <p className='font-medium'>{item.product_name}</p>
                                </div>
                                <p className='mt-1 text-sm text-muted-foreground fa-num'>رنگ : {item.variant_color} | تعداد : {item.quantity}</p>
                            </div>
                            <p className='shrink-0 text-sm'>
                                {formatPrice(item.subtotal)}
                            </p>
                        </div>
                    ))}
                </div>
                <div className='mt-8 text-center'>
                    <Link href={'/products'} className='inline-flex rounded-xl bg-black px-6 py-3 text-white transition hover:bg-gray-800'>
                        بازگشت به فروشگاه
                    </Link>
                </div>
            </div>
        </main>
    )
}

export default OrderResultClient