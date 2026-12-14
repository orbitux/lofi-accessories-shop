'use client'
import { MapPin, Pencil, TicTacToe, X } from 'lucide-react';
import { createAddress, updateAddress } from '@/api/addresses';
import React, { useState } from 'react'
import { IoMdCloseCircle } from "react-icons/io";
import { toast } from 'sonner';
import * as Yup from 'yup'
import { useFormik } from 'formik';
import { AnimatePresence, motion } from 'framer-motion';
import { normalizeDigits } from '@/utils/normalizeDigits';
const inputClassName = `w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800
outline-none transition placeholder:text-gray-400 focus:border-mauve-400 focus:bg-white focus:ring-2 focus:ring-mauve-100
`

const validationSchema = Yup.object({
    title: Yup.string().trim().min(2, 'عنوان آدرس حداقل باید 2 کاراکتر باشد').required('عنوان آدرس الزامی است'),
    recipient_name: Yup.string().trim().required('نام گیرنده الزامی است'),
    phone: Yup.string().transform((value) => normalizeDigits(value)).matches(/^09\d{9}$/, 'شماره موبایل معتبر نیست').required('شماره موبایل الزامی است'),
    province: Yup.string().trim().required('وارد کردن استان الزامی است'),
    city: Yup.string().trim().required('وارد کردن شهر الزامی است'),
    postal_code: Yup.string().transform((value) => normalizeDigits(value)).matches(/^\d{10}$/, 'کد پستی باید 10 رقم باشد').required('وارد کردن کد پستی الزامی است'),
    plaque: Yup.string(),
    unit: Yup.string(),
    address: Yup.string().trim().min(10, 'آدرس باید حداقل 10 کاراکتر باشد').required('وارد کردن آدرس کامل الزامی میباشد')
})

const Add_address = ({ openAddModal, setOpenAddModal, address, onAddressCreated }) => {
    const isEditing = Boolean(address)

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            title: address?.title ?? '',
            recipient_name: address?.recipient_name ?? '',
            phone: address?.phone ?? '',
            province: address?.province ?? '',
            city: address?.city ?? '',
            postal_code: address?.postal_code ?? '',
            plaque: address?.plaque ?? '',
            unit: address?.unit ?? '',
            address: address?.address ?? '',
        },
        validationSchema,
        onSubmit: async (values, { setSubmitting, setStatus }) => {
            try {
                setStatus('')
                const normalizedValues = {
                    ...values,
                    phone: normalizeDigits(values.phone),
                    postal_code: normalizeDigits(values.postal_code)
                }
                if (isEditing) {
                    await updateAddress(address.id, normalizedValues)
                    toast.success('آدرس با موفقیت ویرایش شد', {
                        icon: <Pencil size={14} />,
                        duration: 5000,
                        style: { border: '1px solid #463947' }
                    })
                } else {
                    await createAddress(normalizedValues)
                    toast.success('آدرس با موفقیت ثبت شد', {
                        duration: 5000,
                        style: {
                            color: 'green',
                            border: '1px solid green'
                        }
                    })
                }
                await onAddressCreated?.()
                setOpenAddModal(false)

            } catch (error) {
                console.error('Save address error:', error)

                toast.error(
                    error.response?.data?.message ||
                    'ذخیره آدرس با خطا مواجه شد'
                )
            } finally {
                setSubmitting(false)
            }
        }

    })
    if (!openAddModal) return null

    const closeModal = () => {
        if (formik.isSubmitting) return
        setOpenAddModal(false)
        formik.resetForm()
    }

    const renderFieldError = (name) => {
        if (!formik.touched[name] || !formik.errors[name]) return null
        return (
            <p className='text-xs text-rose-600'>
                {formik.errors[name]}
            </p>
        )
    }

    const renderInput = (name, label, placeholder, type = 'text') => (
        <div className='space-y-2'>
            <label className='text-sm font-medium text-gray-700'>{label}</label>
            <input
                name={name}
                type={type}
                placeholder={placeholder}
                value={formik.values[name]}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className={`${inputClassName} ${formik.touched[name] && formik.errors[name] ? 'border-rose-400 focus:border-rose-400 focus:ring-rose-100' : ''
                    }`}
            />
            {renderFieldError(name)}
        </div>
    )
    return (
        <AnimatePresence>
            {openAddModal && (
                <motion.div
                    key='address-modal-backdrop'
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={closeModal}
                    className='fa-num fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm'
                >
                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.95,
                            y: 20
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0
                        }}
                        exit={{
                            opacity: 0,
                            scale: 0.95,
                            y: 15
                        }}
                        transition={{
                            duration: 0.25,
                            ease: [0.22, 1, 0.36, 1]
                        }}
                        onClick={(e) => e.stopPropagation()}
                        role='dialog'
                        aria-modal='true'
                        aria-labelledby='add-address-title'
                        dir='rtl'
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
                                disabled={formik.isSubmitting}
                                aria-label='بستن پنجره'
                                className='flex h-9 w-9 items-center justify-center rounded-xl text-gray-500 transition hover:bg-gray-100 hover:text-gray-800 disabled:opacity-50'
                            >
                                <X size={20} />
                            </button>
                        </div>
                        <form
                            onSubmit={formik.handleSubmit}
                            className='max-h-[75vh] space-y-5 overflow-y-auto p-5 md:p-7'
                        >
                            <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
                                {renderInput('title', 'عنوان آدرس', 'مثلا خانه یا محل کار')}
                                {renderInput('recipient_name', 'نام گیرنده سفارش', 'نام و نام خانوادگی')}
                                {renderInput('phone', 'شماره تلفن', '09120000000')}
                                {renderInput('province', 'استان محل سکونت', 'مثلا تهران')}
                                {renderInput('city', 'شهر محل سکونت', 'مثلا تهران')}
                                {renderInput('postal_code', 'کد پستی', 'کد پستی 10 رقمی')}
                                {renderInput('plaque', 'پلاک', 'پلاک')}
                                {renderInput('unit', 'واحد', 'واحد')}
                                <div className='space-y-2'>
                                    <label className='text-sm font-medium text-gray-700'>آدرس کامل</label>
                                    <textarea name="address" rows={3} placeholder="خیابان، کوچه، محله و جزئیات آدرس..."
                                        value={formik.values.address}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className={`${inputClassName} resize-none ${formik.touched.address && formik.errors.address
                                            ? 'border-rose-400 focus:border-rose-400 focus:ring-rose-100'
                                            : ''
                                            }`} />
                                    {renderFieldError('address')}
                                </div>
                                {formik.status && (
                                    <p className='rounded-xl bg-rose-50 p-3 text-sm text-rose-600'>
                                        {formik.status}
                                    </p>
                                )}
                                <div className='flex flex-col-reverse items-center gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end'>
                                    <button type='button' disabled={formik.isSubmitting} onClick={closeModal} className='rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 transition disabled:opacity-50'>
                                        انصراف
                                    </button>
                                    <button type='submit' disabled={formik.isSubmitting} className='rounded-xl bg-mauve-700 px-6 py-3 text-sm font-medium text-white transition hover:bg-mauve-800 disabled:cursor-not-allowed disabled:opacity-60'>
                                        {formik.isSubmitting ? 'در حال ذخیره...' : isEditing ? 'ذخیره تغییرات' : 'ذخیره آدرس'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default Add_address