'use client'
import React from 'react'
import { IoNotificationsCircleSharp } from "react-icons/io5";
import { IoMdSettings } from "react-icons/io";
import { useAuth } from '@/context/AuthContext';
import { Bell, User2Icon, UserRound } from 'lucide-react';
const DashboardHeader = () => {
    const { user } = useAuth()
    return (
        <header className='sticky top-0 z-20 flex h-16 items-center justify-between border-b border-mauve-200 bg-white/95 px-4 backdrop-blur-sm md:px-8'>
            <div>
                <p className='text-xs text-mauve-500'>
                    حساب کاربری
                </p>
                <h1 className='text-base font-bold text-mauve-800'>
                    پنل کاربری لوفی
                </h1>
            </div>
            <div className='flex items-center gap-3'>
                <button type='button' aria-label='اعلان ها' className='flex h-10 w-10 items-center justify-center rounded-full text-mauve-600 transition-colors hover:bg-mauve-100'>
                    <Bell size={21} />
                </button>
                <div className='flex items-center gap-2 rounded-full bg-mauve-100 py-1 pe-3 ps-1'>
                    <div className='flex h-9 w-9 items-center justify-center rounded-full bg-white text-mauve-700'>
                        <UserRound size={20} />
                    </div>
                    <span className='max-w-32 truncate font-medium text-mauve-800'>
                        {user?.name || 'کاربر عزیز'}
                    </span>
                </div>
            </div>
        </header>
    )
}

export default DashboardHeader