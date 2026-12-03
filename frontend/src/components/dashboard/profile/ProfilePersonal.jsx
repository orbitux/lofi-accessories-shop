'use client'
import { useAuth } from '@/context/AuthContext'
import { Save, UserRound } from 'lucide-react'
import React, { useEffect } from 'react'

const inputClass = 'w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-mauve-400 focus:bg-white focus:ring-2 focus:ring-mauve-100'
const ProfilePersonal = () => {
    const { user } = useAuth()
    return (
        <section className='rounded-2xl border border-mauve-100 bg-white p-5 shadow-sm md:p-6'>
            <div className='mb-6 flex items-center gap-3 border-b border-gray-100 pb-5'>
                <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-mauve-50 text-mauve-700'>
                    <UserRound size={20} />
                </div>
                <div className='font-bold text-gray-800'>
                    <h2>
                        اطلاعات شخصی
                    </h2>
                    <p className='mt-1 text-xs text-gray-500'>
                        مشخصات حساب کاربری
                    </p>
                </div>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className='space-y-5'>
                <div className='space-y-2'>
                    <label className='text-sm font-medium text-gray-700'>نام و نام خانوادگی</label>
                    <input type="text" placeholder='نام و نام خانوادگی' defaultValue={user?.name || ''} className={inputClass} />
                </div>
                <div className='space-y-2'>
                    <label className='text-sm font-medium text-gray-700'>ایمیل</label>
                    <input type="email" placeholder='example@email.com برای مثال' defaultValue={user?.email || ''} className={inputClass} />
                </div>
                <div className='space-y-2'>
                    <label className='text-sm font-medium text-gray-700'>شماره موبایل</label>
                    <input type="text" placeholder='09120000000' defaultValue={'09120000000'} className={inputClass} />
                </div>
                <button type="submit"
                    className='inline-flex w-full items-center justify-center gap-2 rounded-xl bg-mauve-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-mauve-800'
                >
                    <Save size={17} />
                    ‌ذخیره تغییرات
                </button>
            </form>
        </section>
    )
}

export default ProfilePersonal