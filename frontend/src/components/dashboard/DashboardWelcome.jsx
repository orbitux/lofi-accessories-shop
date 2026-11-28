'use client'
import { useAuth } from '@/context/AuthContext'
import { Sparkle } from 'lucide-react'
import React from 'react'

const DashboardWelcome = () => {
    const { user } = useAuth()
    return (
        <section className='relative overflow-hidden rounded-3xl bg-linear-to-l from-mauve-700 to-mauve-500 p-6 text-white shadow-sm md:p-8'>
            <div className='relative z-10'>
                <div className=' mb-4 flex items-center gap-2 text-sm text-white/80'>
                    <Sparkle size={18} />
                    <span>پنل کاربری لوفی</span>
                </div>
                <h1 className='mb-3 text-2xl font-bold md:text-3xl'>
                    سلام، {user?.name || 'دوست عزیز'} 👋
                </h1>
                <p className='max-w-3xl text-sm leading-7 text-white/80 md:text-base'>
                    به پنل کاربری لوفی خوش اومدی.
                    از اینجا می‌تونی سفارش‌ها، آدرس‌ها و اطلاعات حساب کاربری‌ات رو مدیریت کنی
                </p>
                <div />
                <div />
            </div>
        </section>
    )
}

export default DashboardWelcome