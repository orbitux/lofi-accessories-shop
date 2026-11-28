'use client'
import Link from 'next/link'
import React from 'react'
import { BiSolidDashboard } from "react-icons/bi";
import { CiShoppingBasket } from "react-icons/ci";
import { FaHome } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { IoIosSettings } from "react-icons/io";
import { IoExitOutline } from "react-icons/io5";
import { useAuth } from '@/context/AuthContext';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';

const menuItems = [
    {
        icon: <BiSolidDashboard size={24} />,
        text: "داشبورد",
        link: '/dashboard'
    },
    {
        icon: <CiShoppingBasket size={24} />,
        text: "سفارش های من",
        link: '/dashboard/my-orders'
    },
    {
        icon: <FaHome size={24} />,
        text: "آدرس ها",
        link: '/dashboard/addresses'
    },
    {
        icon: <CgProfile size={24} />,
        text: "پروفایل",
        link: '/dashboard/profile'
    },
    {
        icon: <IoIosSettings size={24} />,
        text: "تنظیمات کاربری",
        link: '/user-setting'
    }
]

const DashboardSidebar = () => {
    const { logout } = useAuth()
    const router = useRouter()
    const pathname = usePathname()
    const handleLogout = async () => {
        await logout()
        router.replace('/login')
    }

    return (
        <aside className='sticky top-0 flex h-screen w-20 shrink-0 flex-col border-l border-mauve-200 bg-white p-3 shadow-sm lg:w-64 lg:p-5'>

            {/* Logo */}
            <Link href={'/dashboard'}
                className='mb-8 flex items-center justify-center gap-3 lg:justify-start '
            >
                <Image src={'/images/logo/logo.png'} alt='Lofi' width={48} height={48}
                    className='h-10 w-10 object-contain lg:h-12 lg:w-12'
                />
                <div className='hidden lg:block'>
                    <p className='text-lg font-bold text-mauve-800'>لوفی</p>
                    <p className='text-xs text-mauve-500'>حساب کاربری</p>
                </div>
            </Link>

            {/* Navigation */}
            <nav className='flex flex-1 flex-col gap-2'>
                {menuItems.map(item => {
                    const Icon = item.icon
                    const isActive = item.link === "/dashboard" ? pathname === item.link : pathname.startsWith(item.link)
                    return (
                        <Link key={item.link} href={item.link} title={item.text}
                            className={`flex items-center justify-center gap-3 rounded-xl px-3 py-3 transition-colors lg:justify-start
                            ${isActive ? 'bg-mauve-700 text-white shadow-sm' : 'text-mauve-700 hover:bg-mauve-100'}
                            `}
                        >
                            {Icon}
                            <span className='hidden text-sm font-medium lg:block'>
                                {item.text}
                            </span>
                        </Link>
                    )
                })}
            </nav>
            {/* Logout */}
            <div className='border-t border-mauve-200 pt-4'>
                <button onClick={handleLogout} title='خروج از حساب کاربری'
                    className='flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl px-3 py-3 text-red-500 transition-colors hover:bg-red-50 lg:justify-start'
                >
                    <IoExitOutline size={23} />
                    <span className='hidden text-sm font-medium lg:block'>خروج از حساب کاربری</span>
                </button>
            </div>
        </aside>
    )
}

export default DashboardSidebar
