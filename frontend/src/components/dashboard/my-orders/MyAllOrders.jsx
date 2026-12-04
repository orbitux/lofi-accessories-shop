'use client'
import React, { useEffect, useState } from 'react'
import MyOrderSummary from './MyOrderSummary'
import { RefreshCw, ShoppingBag } from 'lucide-react'
import { apiUrl } from '@/api/api'

const tabs = [
    { id: 'current', label: 'سفارش های جاری', },
    { id: 'completed', label: 'تکمیل شده', },
    { id: 'cancelled', label: 'لغو شده', },
    { id: 'returned', label: 'مرجوع شده', },
]

const formatDate = (date) => {
    if (!date) return 'نامشخص'
    return new Intl.DateTimeFormat('fa-IR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
    }).format(new Date(date))
}

const normalizeOrder = (order) => ({
    id: order.id,
    date: formatDate(order.created_at),
    status: order.status,
    total: order.total_amount,
    items: order.items.map(item => ({
        id: item.id,
        name: item.product_name,
        quantity: item.quantity,
        price: item.unit_price,
        color: item.variant_color,
        image: item.image_url
    }))
})

const filterOrders = (orders, tab) => {
    switch (tab) {
        case 'current':
            return orders.filter(order =>
                ['pending', 'pid', 'processing', 'shipping'].includes(order.status)
            )
        case 'completed':
            return orders.filter(order => order.status === 'delivered')
        case 'cancelled':
            return orders.filter(order => order.status === 'cancelled')
        case 'returned':
            return orders.filter(order => order.status === 'returned')
        default:
            return orders
    }
}

const MyAllOrders = () => {
    const [activeTab, setActiveTab] = useState('current')
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [retryCount, setRetryCount] = useState(0)

    useEffect(() => {
        let isMounted = true
        const fetchOrders = async () => {
            try {
                setLoading(true)
                setError('')
                const response = await apiUrl.get('/orders')
                if (isMounted) {
                    const normalizedOrders = response.data.orders.map(normalizeOrder)
                    setOrders(normalizedOrders)
                }
            } catch (error) {
                console.error('Failed to fetch orders:', error)
                if (isMounted) {
                    setError(error.response?.data?.message || 'دریافت سفارش ها با خطا مواجه شد')
                }
            } finally {
                if (isMounted) {
                    setLoading(false)
                }
            }
        }
        fetchOrders()
        return () => {
            isMounted = false
        }
    }, [retryCount])

    const filteredOrders = filterOrders(orders, activeTab)
    return (
        <section className='space-y-6'>
            <div className='overflow-x-auto rounded-2xl border border-mauve-100 bg-white p-2 shadow-sm'>
                <div className='flex min-w-max gap-2'>
                    {tabs.map(tab => {
                        const isActive = activeTab === tab.id

                        return (
                            <button key={tab.id} type='button'
                                onClick={() => setActiveTab(tab.id)}
                                className={`rounded-xl px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-mauve-700 text-white shadow-sm' : 'text-gray-500 hover:bg-mauve-50 hover:text-mauve-700'}`}
                            >
                                {tab.label}
                            </button>
                        )
                    })}
                </div>
            </div>
            {loading ? (
                <div>
                    {[1, 2, 3].map(item => (
                        <div
                            key={item}
                            className='animate-pulse rounded-2xl border border-mauve-100 bg-white p-6'
                        >
                            <div className='flex items-center gap-3'>
                                <div className='h-11 w-11 rounded-xl bg-gray-200' />
                                <div className='space-y-2'>
                                    <div className='h-4 w-32 rounded bg-gray-200' />
                                    <div className='h-3 w-24 rounded bg-gray-100' />
                                </div>
                            </div>

                            <div className='mt-6 h-16 rounded-xl bg-gray-100' />
                            <div className='mt-4 h-10 rounded-xl bg-gray-100' />
                        </div>
                    ))}
                </div>
            ) : error ? (
                <div className='flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-white px-6 py-14 text-center'>
                    <p className='font-semibold text-gray-800'>
                        مشکلی در دریافت سفارش ها پیش آمد
                    </p>
                    <p className='mt-2 text-sm text-gray-500'>{error}</p>

                    <button onClick={() => setRetryCount(prev => prev + 1)}
                        className='mt-5 inline-flex items-center gap-2 rounded-xl bg-mauve-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-mauve-800'
                    >
                        <RefreshCw size={16} />
                        تلاش مجدد
                    </button>
                </div>
            ) : filteredOrders.length > 0 ? (
                <div className='space-y-4'>
                    {filteredOrders.map(order => (
                        <MyOrderSummary key={order.id} order={order} />
                    ))}
                </div>

            ) : (
                <div className='flex flex-col items-center justify-center rounded-2xl border border-dashed border-mauve-200 bg-white px-6 py-14 text-center'>
                    <div className='mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-mauve-50 text-mauve-700'>
                        <ShoppingBag size={26} />
                    </div>
                    <h3 className='font-semibold text-gray-800'>
                        سفارشی در این بخش وجود ندارد
                    </h3>

                    <p className='mt-2 text-sm text-gray-500'>
                        در صورت ثبت سفارش, اطلاعات سفارش های شما در این بخش نمایش داده میشود
                    </p>
                </div>

            )}


        </section >
    )
}

export default MyAllOrders