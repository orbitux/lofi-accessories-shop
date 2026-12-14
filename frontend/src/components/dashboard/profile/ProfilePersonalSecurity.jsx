'use client'
import { changePassword } from '@/api/users'
import { useFormik } from 'formik'
import { LockKeyhole, ShieldCheck } from 'lucide-react'
import React, { useState } from 'react'
import { toast } from 'sonner'
import * as Yup from 'yup'
import PasswordInput from './PasswordInput'
const inputClassName = 'w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-mauve-400 focus:bg-white focus:ring-2 focus:ring-mauve-100'
const validationSchema = Yup.object({
    currentPassword: Yup.string().required('رمز عبور فعلی الزامی است'),
    newPassword: Yup.string().min(8, 'رمز عبور جدید باید حداقل 8 کاراکتر باشد').required('رمز عبور جدید الزامی است')
        .notOneOf([Yup.ref('currentPassword')], 'رمز عبور جدید باید با رمز فعلی متفاوت باشد'),
    confirmPassword: Yup.string().oneOf([Yup.ref('newPassword')], 'تکرار رمز عبور با رمز جدید مطابقت ندارد').required('تکرار رمز عبور الزامی است')
})

const ProfilePersonalSecurity = () => {
    const [showPasswords, setShowPasswords] = useState({
        currentPassword: false,
        newPassword: false,
        confirmPassword: false
    })
    const togglePasswordVisibility = (field) => {
        setShowPasswords(prev => ({
            ...prev,
            [field]: !prev[field]
        }))
    }
    const formik = useFormik({
        initialValues: {
            currentPassword: '',
            newPassword: '',
            confirmPassword: ''
        },
        validationSchema,
        onSubmit: async (values, { resetForm }) => {
            try {
                const response = await changePassword({
                    currentPassword: values.currentPassword,
                    newPassword: values.newPassword
                })
                toast.success(response.message || 'رمز عبور با موفقیت تغییر کرد')
                resetForm()
            } catch (error) {
                const message =
                    error.response?.data?.message ||
                    'خطا در تغییر رمز عبور'

                toast.error(message)
            }
        }
    })
    const renderError = (field) => {
        if (!formik.touched[field] || !formik.errors[field]) return null
        return (
            <p className="text-xs text-red-500">
                {formik.errors[field]}
            </p>
        )
    }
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
            <form onSubmit={formik.handleSubmit} className='space-y-5'>
                <div className='space-y-2'>
                    <label className='text-sm font-medium text-gray-700'>رمز عبور فعلی</label>
                    <PasswordInput name='currentPassword' placeholder='رمز عبور فعلی را وارد کنید'
                        {...formik.getFieldProps('currentPassword')}
                        show={showPasswords.currentPassword}
                        onToggle={() => togglePasswordVisibility('currentPassword')}
                        inputClass={inputClassName}
                    />
                    {renderError('currentPassword')}
                </div>
                <div className='space-y-2'>
                    <label className='text-sm font-medium text-gray-700'>رمز عبور جدید</label>
                    <PasswordInput name='newPassword' placeholder='رمز عبور جدید را وارد کنید' className={inputClassName}
                        {...formik.getFieldProps('newPassword')}
                        show={showPasswords.newPassword}
                        onToggle={() => togglePasswordVisibility('newPassword')}
                        inputClass={inputClassName}
                    />
                    {renderError('newPassword')}
                </div>
                <div className='space-y-2'>
                    <label className='text-sm font-medium text-gray-700'>تکرار رمز عبور جدید</label>
                    <PasswordInput name='confirmPassword' placeholder='رمز عبور جدید را مجدد وارد کنید' className={inputClassName}
                        {...formik.getFieldProps('confirmPassword')}
                        show={showPasswords.confirmPassword}
                        onToggle={() => togglePasswordVisibility('confirmPassword')}
                        inputClass={inputClassName}
                    />
                    {renderError('confirmPassword')}
                </div>
                <button type="submit"
                    disabled={formik.isSubmitting}
                    className='inline-flex w-full items-center justify-center gap-2 rounded-xl border border-mauve-200 bg-mauve-50 px-5 py-3 text-sm font-medium text-mauve-700 transition hover:bg-mauve-100
                    disabled:opacity-50 disabled:cursor-not-allowed
                    '
                >
                    <LockKeyhole size={17} />
                    {formik.isSubmitting ? 'در حال تغییر رمز عبور...' : ' تغییر رمز عبور'}
                </button>
            </form>
        </section>
    )
}

export default ProfilePersonalSecurity