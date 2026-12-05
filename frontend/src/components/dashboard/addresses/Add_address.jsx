'use client'
import { MapPin, TicTacToe, X } from 'lucide-react';
import { createAddress, updateAddress } from '@/api/addresses';
import React, { useState } from 'react'
import { IoMdCloseCircle } from "react-icons/io";
import { toast } from 'sonner';

const inputClassName = `w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800
outline-none transition placeholder:text-gray-400 focus:border-mauve-400 focus:bg-white focus:ring-2 focus:ring-mauve-100
`

const Add_address = ({ openAddModal, setOpenAddModal, address, onAddressCreated }) => {
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState('')

    if (!openAddModal) return null

    const isEditing = Boolean(address)
    const closeModal = () => {
        if (submitting) return
        setOpenAddModal(false)
        setError('')
    }
    const handleSubmit = async (e) => {
        e.preventDefault()
        if (submitting) return
        const formData = new FormData(e.currentTarget)
        const addressData = {
            title: formData.get('title').trim(),
            recipient_name: formData.get('recipient_name').trim(),
            phone: formData.get('phone').trim(),
            province: formData.get('province').trim(),
            city: formData.get('city').trim(),
            postal_code: formData.get('postal_code').trim(),
            plaque: formData.get('plaque').trim(),
            unit: formData.get('unit').trim(),
            address: formData.get('address').trim(),
        }
        try {
            setSubmitting(true)
            setError('')
            if (isEditing) {
                await updateAddress(address.id, addressData)
            } else {
                await createAddress(addressData)
            }
            await onAddressCreated?.()
            setOpenAddModal(false)
            toast.success('ثبت آدرس با موفقیت انجام شد', {
                duration: 4000,
                style: {
                    color: "green",
                    border: '1px solid green',
                }
            })
        } catch (error) {
            console.error('Create address error:', error)

            setError(
                error.response?.data?.message ||
                'ثبت آدرس با خطا مواجه شد. لطفاً دوباره تلاش کنید.'
            )
        } finally {
            setSubmitting(false)
        }
    }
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
                                {isEditing ? 'ویرایش آدرس' : 'افزودن آدرس جدید'}
                            </h2>
                            <p className='mt-1 text-xs text-gray-500'>لطفا اطلاعات خواسته شده را با دقت پرنمائید</p>
                        </div>
                    </div>
                    <button
                        type='button'
                        onClick={closeModal}
                        disabled={submitting}
                        aria-label='بستن پنجره'
                        className='flex h-9 w-9 items-center justify-center rounded-xl text-gray-500 transition hover:bg-gray-100 hover:text-gray-800 disabled:opacity-50'
                    >
                        <X size={20} />
                    </button>
                </div>
                <form
                    key={address?.id ?? 'new-address'}
                    onSubmit={handleSubmit}
                    className='max-h-[75vh] space-y-5 overflow-y-auto p-5 md:p-7'
                >
                    <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>عنوان آدرس</label>
                            <input name="title" type="text" defaultValue={address?.title ?? ''} placeholder='خانه یا محل کار' className={inputClassName} />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>نام گیرنده</label>
                            <input name="recipient_name" type="text" defaultValue={address?.recipient_name ?? ''} placeholder='نام و نام خانوادگی' className={inputClassName} />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>شماره تلفن گیرنده </label>
                            <input name="phone" type="tel" defaultValue={address?.phone ?? ''} placeholder='09120000000' className={inputClassName} />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>استان</label>
                            <input name="province" type="text" defaultValue={address?.province ?? ''} placeholder='استان' className={inputClassName} />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>شهر</label>
                            <input name="city" type="text" defaultValue={address?.city ?? ''} placeholder='شهر' className={inputClassName} />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>کدپستی</label>
                            <input name="postal_code" type="text" defaultValue={address?.postal_code ?? ''} placeholder='کد پستی ۱۰ رقمی' className={inputClassName} />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>پلاک</label>
                            <input name="plaque" type="text" defaultValue={address?.plaque ?? ''} placeholder='پلاک' className={inputClassName} />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>واحد</label>
                            <input name="unit" type="text" defaultValue={address?.unit ?? ''} placeholder='واحد' className={inputClassName} />
                        </div>
                        <div className='space-y-2'>
                            <label className='text-sm font-medium text-gray-700'>آدرس کامل</label>
                            <textarea name="address" rows={3} defaultValue={address?.address ?? ''} placeholder="خیابان، کوچه، محله و جزئیات آدرس..." className={`${inputClassName} resize-none`}></textarea>
                        </div>
                        {error && (
                            <p>{error}</p>
                        )}
                        <div className='flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end'>
                            <button type='button' disabled={submitting} onClick={closeModal} className='rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 transition disabled:opacity-50'>
                                انصراف
                            </button>
                            <button type='submit' disabled={submitting} className='rounded-xl bg-mauve-700 px-6 py-3 text-sm font-medium text-white transition hover:bg-mauve-800 disabled:cursor-not-allowed disabled:opacity-60'>
                                {submitting ? 'در حال ذخیره...' : isEditing ? 'ذخیره تغییرات' : 'ذخیره آدرس'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Add_address