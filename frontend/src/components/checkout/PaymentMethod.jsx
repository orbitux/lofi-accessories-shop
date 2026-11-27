import { createOrder } from '@/api/orders'
import { CreditCard, ShieldCheck, Truck, Wallet } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import { toast } from 'sonner'

const PaymentMethod = ({ items, paymentMethod, onPaymentMethodChange, shippingData }) => {
    const router = useRouter()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const totalPrice = (items || []).reduce(
        (total, item) => total + Number(item.subtotal), 0
    )
    const shippingPrice = 150000
    const finallyPrice = totalPrice + shippingPrice
    const paymentOptions = [
        {
            value: 'online',
            title: 'پرداخت آنلاین',
            description: 'پرداخت امن از طریق درگاه بانکی',
            icon: CreditCard
        },
        {
            value: 'card_transfer',
            title: 'کارت به کارت',
            description: 'پرداخت مستقیم و ارسال رسید',
            icon: Wallet
        },
        {
            value: 'cash_on_delivery',
            title: 'پرداخت در محل',
            description: 'پرداخت هنگام تحویل سفارش با کارت بانکی',
            icon: Truck
        }
    ]
    const handleCreateOrder = async () => {
        if (!shippingData) {
            toast.error('لطفا اطلاعات آدرس را تکمیل کنید')
            return
        }
        try {
            setIsSubmitting(true)
            const result = await createOrder(shippingData, paymentMethod)
            const orderId = result.order.orderId
            router.push(`/checkout/result/${orderId}`)
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                'ثبت سفارش با خطا مواجه شد'
            )
        } finally {
            setIsSubmitting(false)
        }
    }
    return (
        <aside className='h-fit rounded-xl border border-mauve-200 bg-white p-5 md:p-6'>
            <div className='mb-6'>
                <span className='text-xs tracking-widest text-mauve-500'>
                    جزئیات پرداخت
                </span>
                <h2 className='mt-2 text-lg font-semibold text-gray-800'>
                    خلاصه پرداخت
                </h2>
            </div>

            <div className='space-y-4 border-b border-mauve-100 pb-5'>
                <div className='flex items-center justify-between text-sm'>
                    <span className='text-gray-500'>جمع کل محصولات</span>
                    <span className='font-medium text-gray-800'>
                        {totalPrice.toLocaleString('fa-IR')}تومان
                    </span>
                </div>
                <div className='flex items-center justify-between text-sm'>
                    <span className='text-gray-500'>هزینه ارسال</span>
                    <span className='font-medium text-gray-800'>
                        {shippingPrice.toLocaleString('fa-IR')}تومان
                    </span>
                </div>
                <div className='flex items-center justify-between py-5'>
                    <span className='font-semibold text-gray-800'>مبلغ قابل پرداخت</span>
                    <div className='text-left'>
                        <span className='block text-lg font-bold text-mauve-700'>{finallyPrice.toLocaleString('fa-IR')}</span>
                        <span className='text-xs text-gray-500'>تومان</span>
                    </div>
                </div>
                <div className='border-t border-mauve-100 pt-5'>
                    <h3 className='mb-4 text-sm font-semibold text-gray-800'>انتخاب روش پرداخت</h3>
                    <div>
                        {paymentOptions.map((option, index) => {
                            const Icon = option.icon
                            return (
                                <label key={option.title}
                                    className='flex cursor-pointer items-center gap-3 rounded-lg border border-mauve-200 p-3 transition hover:border-mauve-400 has-checked:border-mauve-500'
                                >
                                    <input type="radio" name='paymentMethod' value={option.value} checked={paymentMethod === option.value} onChange={() => onPaymentMethodChange(option.value)}
                                        className='accent-mauve-600'
                                    />
                                    <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-mauve-100 text-mauve-700'>
                                        <Icon size={20} />
                                    </div>
                                    <div className='flex flex-col gap-1'>
                                        <span className='text-md font-medium text-gray-800'>
                                            {option.title}
                                        </span>
                                        <span className='text-sm text-gray-500'>
                                            {option.description}
                                        </span>
                                    </div>
                                </label>
                            )
                        })}
                    </div>
                </div>
            </div>
            <button type='button' className='mt-6 w-full rounded-lg bg-mauve-600 py-3 text-sm font-semibold text-white transition hover:bg-mauve-700'
                onClick={handleCreateOrder}
            >
                {isSubmitting ? "در حال ثبت سفارش..." : "پرداخت و ثبت سفارش"}
            </button>
            <div className='mt-4 flex items-center justify-center gap-2 text-xs text-gray-500'>
                <ShieldCheck size={16} />
                پرداخت امن و محافظت از اطلاعات شما
            </div>
        </aside>
    )
}

export default PaymentMethod