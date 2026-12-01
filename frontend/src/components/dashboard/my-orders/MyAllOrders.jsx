'use client'
import React, { useState } from 'react'
import MyOrderSummary from './MyOrderSummary'
import { ShoppingBag } from 'lucide-react'

const tabs = [
    { id: 'current', label: 'سفارش های جاری', },
    { id: 'completed', label: 'تکمیل شده', },
    { id: 'cancelled', label: 'لغو شده', },
    { id: 'returned', label: 'مرجوع شده', },
]

const orders = [
    {
        id: 'LF-1024',
        date: '۱۴۰۵/۰۸/۲۵',
        status: 'shipping',
        total: 1250000,
        items: [
            {
                name: 'گردنبند مدل قلب',
                quantity: 1,
                price: 850000,
            },
            {
                name: 'دستبند مینیمال',
                quantity: 1,
                price: 400000,
            },
        ],
    },
    {
        id: 'LF-1023',
        date: '۱۴۰۵/۰۸/۲۳',
        status: 'processing',
        total: 680000,
        items: [
            {
                name: 'انگشتر مینیمال',
                quantity: 1,
                price: 680000,
            },
        ],
    },
    {
        id: 'LF-1022',
        date: '۱۴۰۵/۰۸/۲۰',
        status: 'delivered',
        total: 2140000,
        items: [
            {
                name: 'ست گردنبند و دستبند',
                quantity: 1,
                price: 2140000,
            },
        ],
    },
    {
        id: 'LF-1021',
        date: '۱۴۰۵/۰۸/۱۸',
        status: 'cancelled',
        total: 540000,
        items: [
            {
                name: 'گوشواره مینیمال',
                quantity: 1,
                price: 540000,
            },
        ],
    },
    {
        id: 'LF-1020',
        date: '۱۴۰۵/۰۸/۱۵',
        status: 'returned',
        total: 790000,
        items: [
            {
                name: 'گردنبند ظریف',
                quantity: 1,
                price: 790000,
            },
        ],
    },
]

const filterOrders = (orders, tab) => {
    switch (tab) {
        case 'current':
            return orders.filter(order =>
                ['pendign', 'pid', 'processing', 'shipping'].includes(order.status)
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
    const filteredOrder = filterOrders(orders, activeTab)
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
            <div className='space-y-4'>
                {filteredOrder.length > 0 ? (
                    filteredOrder.map(order => (
                        <MyOrderSummary key={order.id} order={order} />
                    ))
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
            </div>
        </section>
    )
}

export default MyAllOrders