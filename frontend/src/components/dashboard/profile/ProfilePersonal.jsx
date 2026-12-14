'use client'
import { updateProfile } from '@/api/users'
import { useAuth } from '@/context/AuthContext'
import { normalizeDigits } from '@/utils/normalizeDigits'
import { useFormik } from 'formik'
import { Save, UserRound } from 'lucide-react'
import React, { useEffect } from 'react'
import { toast } from 'sonner'
import * as Yup from 'yup'
const inputClass = 'w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-mauve-400 focus:bg-white focus:ring-2 focus:ring-mauve-100'
const validationSchema = Yup.object({
    name: Yup.string().trim().min(2, 'نام باید حداقل 2 کاراکتر باشد').required('نام و نام خانوادگی الزامی است'),
    email: Yup.string().trim().email('فرمت ایمیل معتبر نیست').required('ایمیل الزامی است'),
    phone: Yup.string().transform(value => normalizeDigits(value)).matches(/^09\d{9}$/, 'شماره موبایل معتبر نیست')
        .required('شماره موبایل الزامی است')
})
const ProfilePersonal = () => {
    const { user, updateUser } = useAuth()
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            name: user?.name || '',
            email: user?.email || '',
            phone: user?.phone || ''
        },
        validationSchema,
        onSubmit: async (values) => {
            try {
                const response = await updateProfile({
                    name: values.name.trim(),
                    email: values.email.trim().toLowerCase(),
                    phone: normalizeDigits(values.phone)
                })
                updateUser(response.user)
                toast.success('اطلاعات حساب کاربری با موفقیت به روزرسانی شد')
            } catch (error) {
                const message =
                    error.response?.data?.message ||
                    'خطا در به‌روزرسانی اطلاعات حساب کاربری'

                toast.error(message)
            }
        }
    })
    const renderError = (field) => {
        if (!formik.touched[field] || !formik.errors[field]) return null

        return (
            <p className='text-xs text-red-500'>
                {formik.errors[field]}
            </p>
        )
    }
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
            <form onSubmit={formik.handleSubmit} className='space-y-5'>
                <div className='space-y-2'>
                    <label className='text-sm font-medium text-gray-700'>نام و نام خانوادگی</label>
                    <input name='name' type="text" placeholder='نام و نام خانوادگی' className={inputClass} {...formik.getFieldProps('name')} />
                    {renderError('name')}
                </div>
                <div className='space-y-2'>
                    <label className='text-sm font-medium text-gray-700'>ایمیل</label>
                    <input name='email' type="email" placeholder='example@email.com برای مثال' className={inputClass} {...formik.getFieldProps('email')} />
                    {renderError('email')}
                </div>
                <div className='space-y-2'>
                    <label className='text-sm font-medium text-gray-700'>شماره موبایل</label>
                    <input name='phone' type="tel" placeholder='09120000000' className={inputClass}
                        {...formik.getFieldProps('phone')}
                    />
                    {renderError('phone')}
                </div>
                <button type="submit"
                    disabled={formik.isSubmitting}
                    className='inline-flex w-full items-center justify-center gap-2 rounded-xl bg-mauve-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-mauve-800 disabled:opacity-50 disabled:cursor-not-allowed'
                >
                    <Save size={17} />
                    {formik.isSubmitting ? 'در حال ذخیره' : ' ‌ذخیره تغییرات'}
                </button>
            </form>
        </section>
    )
}

export default ProfilePersonal