'use client'
import React, { useState } from 'react'
import { IoMdAdd } from "react-icons/io";
import Add_address from './Add_address';
import { MapPin, Plus } from 'lucide-react';
const AddressHeader = () => {
    const [openAddModal, setOpenAddModal] = useState(false)
    return (
        <>
            <div className='flex flex-wrap items-center justify-between gap-4'>
                <div className='flex items-start gap-3'>
                    <div className='flex h-12 w-12 items-center justify-center rounded-2xl bg-mauve-100 text-mauve-700'>
                        <MapPin size={23} />
                    </div>
                    <div>
                        <h1 className='text-2xl font-bold text-gray-800 md:text-3xl'>
                            آدرس های من
                        </h1>
                        <p className='mt-2 text-sm text-gray-500'>
                            در این قسمت میتوانید آدرس های ارسال سفارشات رو مدیریت کنید
                        </p>
                    </div>
                </div>
                <button type='button' onClick={() => setOpenAddModal(true)}
                    className='inline-flex items-center gap-2 rounded-xl bg-mauve-700 px-4 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-mauve-800'
                >
                    <Plus size={18} />
                    افزودن آدرس جدید
                </button>
            </div>
            <Add_address openAddModal={openAddModal} setOpenAddModal={setOpenAddModal} />
        </>
    )
}

export default AddressHeader