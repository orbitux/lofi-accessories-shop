import React from 'react'
import { BriefcaseBusiness, Home, MapPin, Pencil, Phone, RefreshCw, Trash2 } from 'lucide-react';

const AddressBox = ({ addresses, loading, error, onRetry, onEdit, onDelete, deletingId }) => {
    if (loading) {
        return (
            <section className="space-y-4" aria-label="در حال دریافت آدرس‌ها">
                {[1, 2].map(item => (
                    <div
                        key={item}
                        className="animate-pulse rounded-2xl border border-gray-100 bg-white p-5 md:p-6"
                    >
                        <div className="flex items-center gap-3">
                            <div className="h-11 w-11 rounded-xl bg-gray-200" />
                            <div className="space-y-2">
                                <div className="h-4 w-28 rounded bg-gray-200" />
                                <div className="h-3 w-20 rounded bg-gray-100" />
                            </div>
                        </div>

                        <div className="mt-6 space-y-3 border-t border-gray-100 pt-5">
                            <div className="h-4 w-full rounded bg-gray-100" />
                            <div className="h-4 w-2/3 rounded bg-gray-100" />
                            <div className="h-4 w-1/3 rounded bg-gray-100" />
                        </div>
                    </div>
                ))}
            </section>
        )
    }
    if (error) {
        return (
            <div className="rounded-2xl border border-rose-100 bg-rose-50 p-6 text-center">
                <p className="text-sm text-rose-700">{error}</p>
                <button
                    type="button"
                    onClick={onRetry}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm text-rose-700 shadow-sm"
                >
                    <RefreshCw size={16} />
                    تلاش مجدد
                </button>
            </div>
        )
    }
    if (addresses.length === 0) {
        return (
            <div className='rounded-2xl border border-dashed border-gray-200 bg-white px-5 py-12 text-center'>
                <MapPin className='mx-auto text-gray-400' size={32} />
                <h2 className='mt-3 font-semibold text-gray-700'>هنوز آدرسی ثبت نکرده اید</h2>
                <p className='mt-2 text-sm text-gray-500'>
                    برای ثبت اولین آدرس , از دکمه افزودن آدرس جدید استفاده کنید
                </p>
            </div>
        )
    }
    return (
        <section className='space-y-4 fa-num'>
            {addresses.map(address => (
                <article key={address.id}
                    className='rounded-2xl border border-mauve-100 bg-white p-5 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-mauve-200 hover:shadow-md md:p-6'
                >
                    <div className='flex flex-wrap items-start justify-between gap-4'>
                        <div className='flex items-center gap-3'>
                            <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-mauve-50 text-mauve-700 transition-colors duration-300 group-hover:bg-mauve-100'>
                                {address.title === 'خانه' ? (
                                    <Home size={21} />
                                ) : (
                                    <BriefcaseBusiness size={21} />
                                )}
                            </div>
                            <div className='flex flex-wrap items-center gap-2'>
                                <h2 className='font-bold text-gray-800'>
                                    {address.title}
                                </h2>
                                {address.isDefault && (
                                    <span className='rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700'>
                                        آدرس پیشفرض
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className='flex items-center gap-2'>
                            <button
                                onClick={() => onEdit(address)}
                                className='flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-mauve-50 hover:text-mauve-700
                                active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mauve-400
                                '>
                                <Pencil size={17} />
                            </button>
                            <button
                                onClick={() => onDelete(address.id)}
                                disabled={deletingId === address.id}
                                className='flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-rose-50 hover:text-rose-600
                                    active:scale-90
                                    disabled:cursor-not-allowed disabled:opacity-50
                                    focus-visible:outline-none
                                    focus-visible:ring-2 focus-visible:ring-rose-400
                                '>
                                {deletingId === address.id ? (
                                    <RefreshCw size={17} className='animate-spin' />
                                ) : (
                                    <Trash2 size={17} />
                                )}
                            </button>
                        </div>
                    </div>
                    <div className='mt-5 space-y-3 border-t border-gray-100 pt-5'>
                        <div className='flex items-start gap-2 text-sm leading-7 text-gray-600'>
                            <MapPin size={18} className='mt-1 shrink-0 text-mauve-600' />
                            <p>
                                {address.province}, {address.city}, {address.address}
                                {address.plaque && `, پلاک ${address.plaque}`}
                                {address.unit && `, واحد ${address.unit}`}
                            </p>
                        </div>
                        <div className='flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-500'>
                            <div>
                                <span className='text-gray-500'>گیرنده:</span>
                                {address.recipient_name}
                            </div>
                        </div>
                        <div className='flex items-center gap-2'>
                            <Phone size={15} />
                            <span>{address.phone}</span>
                        </div>
                        <div>
                            <span className='text-gray-500'>کد پستی : </span>
                            {address.postal_code}
                        </div>
                    </div>
                </article>
            ))}
        </section>
    )
}

export default AddressBox