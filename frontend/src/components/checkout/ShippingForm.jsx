'use client'
import { createAddress, getAddresses } from '@/api/addresses'
import React, { useEffect, useState } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import * as Yup from 'yup'
import { useFormik } from 'formik'
import { toast } from 'sonner'
import FormLabel from './FormLabel'
import { MapPin, UserRound } from 'lucide-react'
const initialFormData = {
    title: '',
    recipient_name: '',
    province: '',
    phone: '',
    city: '',
    address: '',
    plaque: '',
    unit: '',
    postal_code: ''
}
const inputClass = `
w-full h-12 px-4 rounded-lg border border-mauve-300 bg-white
text-sm text-gray-800 placeholder:text-gray-400 
outline-none transition-all
focus:border-mauve-500
focus:ring-2 focus:ring-mauve-200 fa-num
`
const labelClass = 'block mb-2 text-sm font-medium text-gray-700'

const shippingValidationSchema = Yup.object({
    title: Yup.string().trim().required('عنوان آدرس الزامی است'),
    recipient_name: Yup.string().trim().min(3, 'نام و نام خانوادگی حداقل باید ۳ کاراکتر باشد').required('نام و نام خانوادگی الزامی است'),
    phone: Yup.string().matches(/^09[0-9]{9}$/, 'شماره موبایل باید 11 رقم و با 09 شروع شود').required('شماره موبایل الزامی است'),
    province: Yup.string().trim().required('انتخاب استان الزامی است'),
    city: Yup.string().trim().required('وارد کردن شهر الزامی است'),
    address: Yup.string().trim().min(10, 'آدرس باید حداقل 10 کاراکتر باشد').required('آدرس کامل الزامی است'),
    plaque: Yup.string().trim().required('وارد کردن پلاک الزامی است'),
    unit: Yup.string().trim(),
    postal_code: Yup.string().matches(/^[0-9]{10}$/, 'کد پستی باید 10 رقم باشد').required('کد پستی الزامی است')
})
const mapAddressToForm = (address) => ({
    title: address.title || '',
    recipient_name: address.recipient_name || '',
    phone: address.phone || '',
    province: address.province || '',
    city: address.city || '',
    address: address.address || '',
    plaque: address.plaque || '',
    unit: address.unit || '',
    postal_code: address.postal_code || ''
})
const ShippingForm = ({ onShippingChange }) => {
    const [addresses, setAddresses] = useState([])
    const [selectedAddress, setSelectedAddress] = useState('new')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const formik = useFormik({
        initialValues: initialFormData,
        validationSchema: shippingValidationSchema,
        validateOnBlur: true,
        validateOnChange: true,
        onSubmit: async (values, { setSubmitting }) => {

            try {
                const payload = Object.fromEntries(
                    Object.entries(values).map(([key, value]) => [
                        key,
                        typeof value === 'string' ? value.trim() : value
                    ])
                )
                onShippingChange?.(payload)
                const newAddress = await createAddress(payload)
                setAddresses(prev => [newAddress, ...prev])
                setSelectedAddress(String(newAddress.id))
                formik.setValues(mapAddressToForm(newAddress))
                toast.success('آدرس با موفقیت ذخیره شد', {
                    description: 'آدرس جدید به فهرست آدرس های شما افزوده شد.',
                    duration: 4000
                })
            } catch (error) {
                console.error('Failed to save addresses:', error)
                toast.error('ذخیره آدرس با خطا مواجه شد', {
                    description: error.response?.data?.message || 'لطفا دوباره تلاش کنید',
                    duration: 4000,
                })
            }
        }
    })
    useEffect(() => {
        onShippingChange?.(formik.values)
    }, [formik.values, onShippingChange])
    const getInputClass = (field) => {
        const hasError = formik.touched[field] && formik.errors[field]
        return `${inputClass} transition-all duration-200 ${hasError ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100' :
            'focus:border-[#b77b9b] focus:ring-2 focus:ring-[#b77b9b]/15'
            }`
    }
    useEffect(() => {
        const fetchAddresses = async () => {
            try {
                setLoading(true)
                setError('')
                const data = await getAddresses()
                setAddresses(data)
            } catch (error) {
                console.error('Failed to save address:', error)
                setError(
                    error.response?.data?.message ||
                    'دریافت آدرس‌های ذخیره‌شده با خطا مواجه شد.'
                )
            } finally {
                setLoading(false)
            }
        }
        fetchAddresses()
    }, [])

    const handleAddressChange = (value) => {
        setSelectedAddress(value)
        if (value === 'new') {
            formik.resetForm()
            return
        }
        const selected = addresses.find(address => String(address.id) === value)
        if (!selected) return
        formik.setValues(mapAddressToForm(selected))
        formik.setTouched({})
    }
    return (
        <section className='container mx-auto'>
            <div className='mb-7'>
                <span className='text-xs tracking-widest text-mauve-500'>
                    اطلاعات ارسال
                </span>
                <h2 className='mt-2 text-xl font-semibold text-gray-800'>
                    اطلاعات گیرنده و آدرس ارسال
                </h2>
                <p className='mt-2 text-sm text-gray-500'>
                    لطفا اطلاعات زیر را برای ارسال سفارش خود وارد کنید
                </p>
            </div>
            <div className='rounded-xl border border-mauve-200 bg-white p-5 md:p-7'>
                {loading ? (
                    <p className='mb-6 text-sm text-gray-500'>
                        در حال دریافت آدرس های ذخیره شده...
                    </p>
                ) : (
                    <div>
                        <FormLabel className={labelClass}>
                            انتخاب آدرس از بین آدرس های ذخیره شده
                        </FormLabel>
                        <Select value={selectedAddress} onValueChange={handleAddressChange}>
                            <SelectTrigger className="h-12 w-full border-mauve-300 bg-white text-sm focus:ring focus:ring-mauve-200">
                                <SelectValue placeholder="انتخاب آدرس" >
                                    {selectedAddress === 'new' ? 'افزودن آدرس جدید' : addresses.find(address => String(address.id) === selectedAddress)
                                        ?.title + ' - ' + addresses.find(address => String(address.id) === selectedAddress)?.city
                                    }
                                </SelectValue>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="new">
                                    افزودن آدرس جدید
                                </SelectItem>
                                {addresses.map(address => (
                                    <SelectItem key={address.id} value={String(address.id)}>
                                        {address.title} - {address.city}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <div className='mt-7 mb-5 h-px w-full bg-linear-to-r from-transparent via-mauve-300 to-transparent' />
                        {error && (
                            <p className='mt-2 text-sm text-red-500'>
                                {error}
                            </p>
                        )}
                    </div>

                )}

                <form onSubmit={formik.handleSubmit} className='space-y-6'>
                    {/* Recipient Information */}
                    <div className='space-y-5'>
                        <div className='flex items-center gap-3'>
                            <div className='flex size-10 items-center justify-center rounded-xl bg-[#f5edf2] text-[#a66b8c]'>
                                <UserRound size={20} />
                            </div>
                            <div>
                                <h3 className='font-semibold text-zinc-800'>اطلاعات گیرنده</h3>
                                <p className='text-xs text-muted-foreground'>
                                    مشخصات فرد تحویل گیرنده سفارش
                                </p>
                            </div>
                        </div>
                        <div>
                            <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
                                <div>
                                    <FormLabel className={labelClass} htmlFor="title" required>
                                        عنوان آدرس
                                    </FormLabel>
                                    <input type="text" placeholder='مثلا خانه یا محل کار' className={getInputClass('title')}
                                        {...formik.getFieldProps('title')}
                                    />
                                    {formik.touched.title && formik.errors.title && (
                                        <p className='mt-2 text-xs text-red-500'>
                                            {formik.errors.title}
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <FormLabel className={labelClass} htmlFor="recipient_name" required>
                                        نام و نام خانوادگی
                                    </FormLabel>
                                    <input type="text" placeholder='مثلا محمد صفرپور' className={getInputClass('recipient_name')}
                                        {...formik.getFieldProps('recipient_name')}
                                    />
                                    {formik.touched.recipient_name && formik.errors.recipient_name && (
                                        <p className='mt-2 text-xs text-red-500'>
                                            {formik.errors.recipient_name}
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <FormLabel className={labelClass} htmlFor="phone" required>
                                        شماره موبایل
                                    </FormLabel>
                                    <input type="tel" placeholder='09121111111' className={getInputClass('phone')}
                                        {...formik.getFieldProps('phone')}
                                    />
                                    {formik.touched.phone && formik.errors.phone && (
                                        <p className='mt-2 text-xs text-red-500'>
                                            {formik.errors.phone}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='border-t border-mauve-100 pt-6'>
                        <div className='space-y-5'>
                            <div className='flex items-center gap-3'>
                                <div className='flex size-10 items-center justify-center rounded-xl bg-[#f5edf2] text-[#a66b8c]'>
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <h3 className='font-semibold text-zinc-800'>اطلاعات محل تحویل</h3>
                                    <p className='text-xs text-muted-foreground'>نشانی دقیق برای ارسال سفارش</p>
                                </div>
                            </div>

                            <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
                                <div>
                                    <FormLabel className={labelClass} htmlFor="province" required>استان</FormLabel>
                                    <input type="text" placeholder='استان محل سکونت' className={getInputClass('province')}
                                        {...formik.getFieldProps('province')}
                                    />
                                    {formik.touched.province && formik.errors.province && (
                                        <p className='mt-2 text-xs text-red-500'>
                                            {formik.errors.province}
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <FormLabel className={labelClass} htmlFor="city" required>شهر</FormLabel>
                                    <input type="text" placeholder='شهر محل سکونت' className={getInputClass('city')}
                                        {...formik.getFieldProps('city')}
                                    />
                                    {formik.touched.city && formik.errors.city && (
                                        <p className='mt-2 text-xs text-red-500'>
                                            {formik.errors.city}
                                        </p>
                                    )}
                                </div>
                                <div className='md:col-span-2'>
                                    <FormLabel className={labelClass} htmlFor="address" required>آدرس کامل</FormLabel>
                                    <textarea rows={3} placeholder="خیابان، کوچه، پلاک و سایر جزئیات..." className={`${getInputClass('address')} h-auto resize-none py-3`}
                                        {...formik.getFieldProps('address')}
                                    />
                                    {formik.touched.address && formik.errors.address && (
                                        <p className='mt-2 text-xs text-red-500'>
                                            {formik.errors.address}
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <FormLabel className={labelClass} htmlFor="plaque" required>پلاک</FormLabel>
                                    <input type="text" placeholder='شماره پلاک' className={getInputClass('plaque')}
                                        {...formik.getFieldProps('plaque')}
                                    />
                                    {formik.touched.plaque && formik.errors.plaque && (
                                        <p className='mt-2 text-xs text-red-500'>
                                            {formik.errors.plaque}
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <FormLabel className={labelClass} htmlFor="unit">واحد</FormLabel>
                                    <input type="text" placeholder='شماره واحد' className={getInputClass('unit')}
                                        {...formik.getFieldProps('unit')}
                                    />
                                    {formik.touched.unit && formik.errors.unit && (
                                        <p className='mt-2 text-xs text-red-500'>
                                            {formik.errors.unit}
                                        </p>
                                    )}
                                </div>
                                <div className='md:col-span-2'>
                                    <FormLabel className={labelClass} htmlFor="postal_code" required>کد پستی</FormLabel>
                                    <input title="کد پستی باید 10 رقم باشد" type="text" inputMode='numeric' maxLength={10} placeholder='کد پستی 10 رقمی' className={getInputClass('postal_code')}
                                        {...formik.getFieldProps('postal_code')}
                                    />
                                    {formik.touched.postal_code && formik.errors.postal_code && (
                                        <p className='mt-2 text-xs text-red-500'>
                                            {formik.errors.postal_code}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                    {selectedAddress === 'new' && (
                        <div className='border-t border-mauve-100 pt-6'>
                            <button type='submit' disabled={formik.isSubmitting} className='h-12 w-full rounded-lg bg-mauve-600
                            text-sm font-semibold text-white transition-all hover:bg-mauve-700 disabled:cursor-not-allowed
                            disabled:opacity-60 md:w-auto md:px-10
                            '>
                                {formik.isSubmitting ? 'درحال ذخیره آدرس...' : 'ذخیره آدرس'}
                            </button>
                        </div>
                    )}
                </form>
            </div>
        </section>
    )
}

export default ShippingForm