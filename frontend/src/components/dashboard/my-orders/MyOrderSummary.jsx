import { CalendarDays, ChevronLeft, Package } from 'lucide-react'
import React from 'react'

const statusConfig = {
  pending: {
    label: 'در انتظار پرداخت',
    className: 'bg-amber-50 text-amber-700 ring-amber-200'
  },
  paid: {
    label: 'پرداخت شده',
    className: 'bg-blue-50 text-blue-700 ring-blue-200'
  },
  processing: {
    label: 'در حال آماده سازی',
    className: 'bg-violet-50 text-violet-700 ring-violet-200'
  },
  shipping: {
    label: 'در حال ارسال',
    className: 'bg-sky-50 text-sky-700 ring-sky-200'
  },
  delivered: {
    label: 'تحویل شده',
    className: 'bg-emerald-50 text-emerald-700 ring-emerald-200'
  },
  cancelled: {
    label: 'لغو شده',
    className: 'bg-rode-50 text-rose-700 ring-rode-200'
  },
  returned: {
    label: 'مرجوع شده',
    className: 'bg-gray-100 text-gray-600 ring-gray-200'
  }
}
const formatPrice = (price) =>
  new Intl.NumberFormat('fa-IR').format(price) + 'تومان'

const MyOrderSummary = ({ order }) => {
  const status = statusConfig[order.status] || {
    label: 'نامشخص',
    className: 'bg-gray-100 text-gray-600 ring-gray-200'
  }
  return (
    <article className='rounded-2xl border border-mauve-100 bg-white p-5 shadow-sm transition hover:shadow-md md:p-6'>
      <div className='flex flex-wrap items-start justify-between gap-4'>
        <div className='flex items-center gap-3'>
          <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-mauve-50 text-mauve-700'>
            <Package size={22} />
          </div>
          <div>
            <p className='text-sm font-bold text-gray-800'>سفارش {order.id}</p>
            <div className='mt-1 flex items-center gap-1.5 text-xs text-gray-500'>
              <CalendarDays size={14} />
              <span>{order.date}</span>
            </div>
          </div>
          <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-medium ring-1 ring-inset ${status.className}`}>
            {status.label}
          </span>
        </div>
        <div className='my-5 space-y-6'>
          {order.items.map((item, index) => (
            <div key={`${order.id}-${index}`} className='flex items-center justify-between gap-3 rounded-xl bg-gray-50 px-4 py-3'>
              <div>
                <p className='text-sm font-medium text-gray-700'>{item.name}</p>
                <p className='fa-num text-xs text-gray-500'>تعداد : {item.quantity}</p>
              </div>
              <p className='whitespace-nowrap text-sm font-medium text-gray-700'>{formatPrice(item.price)}</p>
            </div>
          ))}
        </div>
      </div>

      <div className='flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4'>
        <div>
          <p className='text-sm text-gray-500'>مبلغ کل سفارش</p>
          <p className='mt-1 text-base font-bold text-mauve-700'>{formatPrice(order.total)}</p>
        </div>

        <div className='inline-flex items-center gap-1 text-sm font-medium text-mauve-700'>
          <span>جزئیات سفارش</span>
          <ChevronLeft size={17} />
        </div>
      </div>
    </article>
  )
}

export default MyOrderSummary