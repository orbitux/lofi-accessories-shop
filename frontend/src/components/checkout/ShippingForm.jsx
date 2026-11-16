import React from 'react'

const ShippingForm = () => {
    const inputClass = `
    w-full h-12 px-4 rounded-lg border border-mauve-300 bg-white
    text-sm text-gray-800 placeholder:text-gray-400 
    outline-none transition-all
    focus:border-mauve-500
    focus:ring-2 focus:ring-mauve-200 fa-num
    `
    const labelClass = 'block mb-2 text-sm font-medium text-gray-700'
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
                <form className='space-y-6'>
                    <div>
                        <h3 className='mb-5 text-sm font-semibold text-gray-700'>
                            مشخصات گیرنده
                        </h3>
                        <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
                            <div>
                                <label className={labelClass}>
                                    نام و نام خانوادگی
                                </label>
                                <input type="text" placeholder='مثلا محمد صفرپور' className={inputClass} />
                            </div>
                            <div>
                                <label className={labelClass}>
                                    شماره موبایل
                                </label>
                                <input type="tel" placeholder='09121111111' className={inputClass} />
                            </div>
                        </div>
                    </div>
                    <div className='border-t border-mauve-100 pt-6'>
                        <h3 className='mb-5 text-sm font-semibold text-gray-700'>
                            آدرس تحویل سفارش
                        </h3>
                        <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
                            <div>
                                <label className={labelClass}>استان</label>
                                <input type="text" placeholder='استان محل سکونت' className={inputClass} />
                            </div>
                            <div>
                                <label className={labelClass}>شهر</label>
                                <input type="text" placeholder='شهر محل سکونت' className={inputClass} />
                            </div>
                            <div className='md:col-span-2'>
                                <label className={labelClass}>آدرس کامل</label>
                                <textarea rows={3} placeholder="خیابان، کوچه، پلاک و سایر جزئیات..." className={`${inputClass} h-auto resize-none py-3`} />
                            </div>
                            <div>
                                <label className={labelClass}>پلاک</label>
                                <input type="text" placeholder='شماره پلاک' className={inputClass} />
                            </div>
                            <div>
                                <label className={labelClass}>واحد</label>
                                <input type="text" placeholder='شماره واحد' className={inputClass} />
                            </div>
                            <div className='md:col-span-2'>
                                <label className={labelClass}>کد پستی</label>
                                <input type="text" inputMode='numeric' maxLength={10} placeholder='کد پستی 10 رقمی' className={inputClass} />
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default ShippingForm