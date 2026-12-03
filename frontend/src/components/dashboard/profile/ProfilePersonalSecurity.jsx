'use client'
import { LockKeyhole, ShieldCheck } from 'lucide-react'
import React from 'react'

const inputClassName = 'w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-mauve-400 focus:bg-white focus:ring-2 focus:ring-mauve-100'
const ProfilePersonalSecurity = () => {
    return (
        <section className='rounded-2xl border border-mauve-100 bg-white p-5 shadow-sm mb:p-6'>
            <div className='mb-6 flex items-center gap-3 border-b border-gray-100 pb-5'>
                <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600'>
                    <ShieldCheck size={21} />
                </div>
                <div>
                    <h2 className='font-bold text-gray-800'>
                        امنیت حساب
                    </h2>
                    <p className='mt-1 text-xs text-gray-500'>
                        برای امنیت بیشتر حساب کاربری, رمز عبور خود را به روز نگه دارید
                    </p>
                </div>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className='space-y-5'>
                <div className='space-y-2'>
                    <label className='text-sm font-medium text-gray-700'>رمز عبور فعلی</label>
                    <input type="password" placeholder='رمز عبور فعلی را وارد کنید' className={inputClassName} />
                </div>
                <div className='space-y-2'>
                    <label className='text-sm font-medium text-gray-700'>رمز عبور جدید</label>
                    <input type="password" placeholder='رمز عبور جدید را وارد کنید' className={inputClassName} />
                </div>
                <div className='space-y-2'>
                    <label className='text-sm font-medium text-gray-700'>تکرار رمز عبور جدید</label>
                    <input type="text" placeholder='رمز عبور جدید را مجدد وارد کنید' className={inputClassName} />
                </div>
                <button type="submit"
                    className='inline-flex w-full items-center justify-center gap-2 rounded-xl border border-mauve-200 bg-mauve-50 px-5 py-3 text-sm font-medium text-mauve-700 transition hover:bg-mauve-100'
                >
                    <LockKeyhole size={17} />
                    تغییر رمز عبور
                </button>
            </form>
        </section>
    )
}

export default ProfilePersonalSecurity