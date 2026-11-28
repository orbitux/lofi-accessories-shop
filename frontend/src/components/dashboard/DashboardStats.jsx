'use client'
import React from 'react'
import { Clock3, PackageCheck, ShoppingBag } from 'lucide-react';
const stats = [
    {
        title: 'کل سفارش ها',
        value: '10',
        description: 'تمام سفارش های ثبت شده',
        icon: ShoppingBag,
        iconStyle: 'bg-mauve-100 text-mauve-700'
    },
    {
        title: 'سفارش های تکمیل شده',
        value: '8',
        description: 'سفارش های تکمیل شده',
        icon: PackageCheck,
        iconStyle: 'bg-emerald-50 text-emerald-600'
    },
    {
        title: 'سفارش‌های در انتظار',
        value: '۲',
        description: 'سفارش‌های در حال پیگیری',
        icon: Clock3,
        iconStyle: 'bg-amber-50 text-amber-600'
    }
]
const DashboardStats = () => {
    return (
        <section className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3'>
            {stats.map(stat => {
                const Icon = stat.icon
                return (
                    <div key={stat.title}
                        className='rounded-2xl border border-mauve-100 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md'
                    >
                        <div className='mb-5 flex items-start justify-between'>
                            <div>
                                <p className='text-sm text-gray-500'>{stat.title}</p>
                                <h3 className='fa-num mt-3 text-3xl font-bold text-gray-800'>{stat.value}</h3>
                            </div>
                            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.iconStyle}`}>
                                <Icon size={23} />
                            </div>
                        </div>
                        <p className='text-xs text-gray-400'>{stat.description}</p>
                    </div>

                )
            })}
        </section>
    )
}

export default DashboardStats