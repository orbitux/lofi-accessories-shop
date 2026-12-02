import { MapPin, X } from 'lucide-react';
import React from 'react'
import { IoMdCloseCircle } from "react-icons/io";

const inputClassName = `w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800
outline-none transition placeholder:text-gray-400 focus:border-mauve-400 focus:bg-white focus:ring-2 focus:ring-mauve-100
`

const Add_address = ({ openAddModal, setOpenAddModal }) => {
    if (!openAddModal) return null
    const closeModal = () => setOpenAddModal(false)
    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm' onClick={closeModal}>
            <div
                role='dialog'
                aria-modal="true"
                aria-labelledby='add-address-title'
                dir='rtl'
                onClick={(e) => e.stopPropagation()}
                className='w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl'
            >
                <div className='flex items-center justify-between border-b border-gray-100 px-5 py-5 md:px-7'>
                    <div className='flex items-center gap-3'>
                        <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-mauve-50 text-mauve-700'>
                            <MapPin size={22} />
                        </div>
                        <div>
                            <h2 id='add-address-title' className='text-lg font-bold text-gray-800'>
                                افزودن آدرس جدید
                            </h2>
                            <p className='mt-1 text-xs text-gray-500'>لطفا اطلاعات خواسته شده را با دقت پرنمائید</p>
                        </div>
                    </div>
                    <button
                        type='button'
                        onClick={closeModal}
                        aria-label='بستن پنجره'
                        className='flex h-9 w-9 items-center justify-center rounded-xl text-gray-500 transition hover:bg-gray-100 hover:text-gray-800'
                    >
                        <X size={20} />
                    </button>
                </div>
                <form
                    onSubmit={(e) => e.preventDefault()}
                    className='max-h-[75vh] space-y-5 overflow-y-auto p-5 md:p-7'
                >
                    <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>عنوان آدرس</label>
                            <input type="text" placeholder='خانه یا محل کار' className={inputClassName} />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>نام گیرنده</label>
                            <input type="text" placeholder='نام و نام خانوادگی' className={inputClassName} />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>شماره تلفن گیرنده </label>
                            <input type="tel" placeholder='09120000000' className={inputClassName} />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>استان</label>
                            <input type="text" placeholder='استان' className={inputClassName} />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>شهر</label>
                            <input type="text" placeholder='شهر' className={inputClassName} />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>کدپستی</label>
                            <input type="text" placeholder='کد پستی ۱۰ رقمی' className={inputClassName} />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>پلاک</label>
                            <input type="text" placeholder='پلاک' className={inputClassName} />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>واحد</label>
                            <input type="text" placeholder='واحد' className={inputClassName} />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>آدرس کامل</label>
                            <textarea rows={3} placeholder="خیابان، کوچه، محله و جزئیات آدرس..." className={`${inputClassName} resize-none`}></textarea>
                        </div>
                        <div className='flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end'>
                            <button type='button' onClick={closeModal} className='rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 transition'>
                                انصراف
                            </button>
                            <button type='button' className='rounded-xl bg-mauve-700 px-6 py-3 text-sm font-medium text-white transition hover:bg-mauve-800'>
                                ذخیره آدرس
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Add_address