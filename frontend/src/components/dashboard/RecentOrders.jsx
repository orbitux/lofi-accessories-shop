import React from 'react'
import { FcCancel } from "react-icons/fc";
import { TiTick } from "react-icons/ti";
import { CgSandClock } from "react-icons/cg";
import Link from 'next/link';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
const orders = [
    {
        id: "LF-1024",
        date: '۱۴۰۵/۰۸/۰۱',
        items: 2,
        total: 1250000,
        status: 'delivered'
    },
    {
        id: 'LF-1023',
        date: '۱۴۰۵/۰۸/۲۳',
        items: 2,
        total: 680000,
        status: 'processing',
    },
    {
        id: 'LF-1022',
        date: '۱۴۰۵/۰۸/۲۰',
        items: 3,
        total: 2140000,
        status: 'pending',
    }
]
const statusConfig = {
    pending: {
        label: 'در انتظار پرداخت',
        className: 'bg-amber-50 text-amber-700 ring-amber-200',
    },
    paid: {
        label: 'پرداخت شده',
        className: 'bg-blue-50 text-blue-700 ring-blue-200'
    },
    processing: {
        label: 'در حال آماده سازی',
        className: 'bg-violet-50 text-violet-700 ring-violet-200'
    },
    shipping: {
        label: 'در حال ارسال',
        className: 'bg-sky-50 text-sky-700 ring-sky-200'
    },
    delivered: {
        label: 'تحویل شده',
        className: 'bg-emerald-50 text-emerald-700 ring-emerald-200'
    },
    cancelled: {
        label: 'لغو شده',
        className: 'bg-rose-50 text-rose-700 ring-rose-200'
    }
}
const formatPrice = (price) => new Intl.NumberFormat('fa-IR').format(price) + 'تومان'
const RecentOrders = () => {
    return (
        <section className='overflow-hidden rounded-2xl border border-mauve-100 bg-white shadow-sm'>
            <div className='flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 p-5 md:p-6'>
                <div>
                    <h2 className='text-lg font-bold text-gray-800'>آخرین سفارش ها</h2>
                    <p className='mt-1 text-xm text-gray-500'>مروری بر سفارش های اخیر شما</p>
                </div>
                <Link href={'/dashboard/my-orders'}
                    className='inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-mauve-700 transition hover:bg-mauve-50'
                >
                    مشاهده همه
                    <ArrowLeft size={16} />
                </Link>
            </div>
            {orders.length === 0 ? (
                <div className='flex flex-col items-center justify-center px-6 py-14 text-center'>
                    <div className='mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-mauve-50 text-mauve-600'>
                        <ShoppingBag size={26} />
                    </div>
                    <h3 className='font-semibold text-gray-800'>
                        هنوز سفارشی ثبت نکرده اید
                    </h3>
                    <p className='mt-2 text-sm text-gray-500'>
                        پس از ثبت سفارش اطلاعات آن در این بخش نمایش داده میشود
                    </p>
                </div>
            ) : (
                <div className='overflow-x-auto'>
                    <table className='w-full min-w-162.5 text-right'>
                        <thead className='bg-gray-50/80 text-xs text-gray-500'>
                            <tr>
                                <th className='px-6 py-4 font-medium'>شماره سفارش</th>
                                <th className='px-6 py-4 font-medium'>تاریخ</th>
                                <th className='px-6 py-4 font-medium'>تعداد کالا</th>
                                <th className='px-6 py-4 font-medium'>مبلغ کل</th>
                                <th className='px-6 py-4 font-medium'>وضعیت</th>
                            </tr>
                        </thead>
                        <tbody className='divide-y divide-gray-100'>
                            {orders.map(order => {
                                const status = statusConfig[order.status] || {
                                    label: order.status,
                                    className: 'bg-gray-100 text-gray-600 ring-gray-200'
                                }
                                return (
                                    <tr key={order.id} className='transition hover:bg-mauve-300/40'>
                                        <td className='whitespace-nowrap fa-num px-6 py-5 text-sm font-semibold text-gray-800'>
                                            {order.id}
                                        </td>
                                        <td className='whitespace-nowrap px-6 py-5 text-sm text-gray-500'>
                                            {order.date}
                                        </td>
                                        <td className='px-6 py-5 fa-num text-sm text-gray-600'>
                                            {order.items}
                                        </td>
                                        <td className='whitespace-nowrap px-6 py-5 text-sm font-medium text-gray-800'>
                                            {formatPrice(order.total)}
                                        </td>
                                        <td className='whitespace-nowrap px-6 py-5'>
                                            <span 
                                                className={`inline-flex rounded-full px-3 py-1.5 text-xs font-medium ring-1 ring-inset ${status.className}`}
                                            >
                                                {status.label}
                                            </span>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    )
}

export default RecentOrders