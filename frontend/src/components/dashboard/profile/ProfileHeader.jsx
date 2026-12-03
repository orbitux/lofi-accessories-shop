import React from 'react'
import ProfilePersonal from './ProfilePersonal'
import ProfilePersonalSecurity from './ProfilePersonalSecurity'
import { UserRound } from 'lucide-react'

const ProfileHeader = () => {
    return (
        <div className='space-y-6'>
            <div className='flex items-center gap-3'>
                <div className='flex h-12 w-12 items-center justify-center rounded-2xl bg-mauve-100 text-mauve-700'>
                    <UserRound size={23} />
                </div>
                <div>
                    <h1 className='text-2xl font-bold text-gray-800 md:text-3xl'>پروفایل من</h1>
                    <p className='mt-2 text-sm text-gray-500'>اطلاعات حساب کاربری خودرا مدیریت کنید</p>
                </div>
            </div>
            <div className='grid grid-cols-1 gap-6 xl:grid-cols-2'>
                <ProfilePersonal />
                <ProfilePersonalSecurity />
            </div>
        </div>
    )
}

export default ProfileHeader