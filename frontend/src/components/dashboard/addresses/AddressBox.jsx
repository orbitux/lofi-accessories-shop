import React from 'react'
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import Add_address from './Add_address';
import { BriefcaseBusiness, Home, MapPin, Pencil, Phone, Trash2 } from 'lucide-react';
const addresses = [
    {
        id: 1,
        title: 'خانه',
        recipient: 'نام گیرنده',
        phone: '09120000000',
        province: 'تهران',
        city: 'تهران',
        address: 'تهران، کوچه قیوم‌آبادی، پلاک ۵۴، واحد ۵',
        postalCode: '1686637517',
        isDefault: true,
    },
    {
        id: 2,
        title: 'محل کار',
        recipient: 'نام گیرنده',
        phone: '09120000000',
        province: 'تهران',
        city: 'تهران',
        address: 'تهران، خیابان نمونه، کوچه دوم، پلاک ۱۲',
        postalCode: '1689909980',
        isDefault: false,
    },
]
const AddressBox = () => {
    return (
        <section className='space-y-4 fa-num'>
            {addresses.map(address => (
                <article key={address.id}
                    className='rounded-2xl border border-mauve-100 bg-white p-5 shadow-sm transition hover:shadow-md md:p-6'
                >
                    <div className='flex flex-wrap items-start justify-between gap-4'>
                        <div className='flex items-center gap-3'>
                            <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-mauve-50 text-mauve-700'>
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
                            <button className='flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-mauve-50 hover:text-mauve-700'>
                                <Pencil size={17} />
                            </button>
                            <button className='flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-rose-50 hover:text-rose-600'>
                                <Trash2 size={17} />
                            </button>
                        </div>
                    </div>
                    <div className='mt-5 space-y-3 border-t border-gray-100 pt-5'>
                        <div className='flex items-start gap-2 text-sm leading-7 text-gray-600'>
                            <MapPin size={18} className='mt-1 shrink-0 text-mauve-600' />
                            <p>
                                {address.province}, {address.city}, {address.address}
                            </p>
                        </div>
                        <div className='flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-500'>
                            <div>
                                <span className='text-gray-500'>گیرنده:</span>
                                {address.recipient}
                            </div>
                        </div>
                        <div className='flex items-center gap-2'>
                            <Phone size={15} />
                            <span>{address.phone}</span>
                        </div>
                        <div>
                            <span className='text-gray-500'>کد پستی : </span>
                            {address.postalCode}
                        </div>
                    </div>
                </article>
            ))}
        </section>
    )
}

export default AddressBox