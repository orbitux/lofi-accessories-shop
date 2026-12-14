import { Eye, EyeOff } from 'lucide-react'
import React from 'react'

const PasswordInput = ({ name, placeholder, value, onChange, onBlur, show, onToggle, inputClass }) => {
    return (
        <div className='relative'>
            <input
                type={show ? 'text' : 'password'}
                name={name}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                placeholder={placeholder}
                autoComplete='off'
                className={`${inputClass} pl-12`}
            />
            <button
                type='button'
                onClick={onToggle}
                aria-label={show ? 'نمایش رمز عبور' : 'مخفی کردن رمز عبور'}
                className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-mauve-400'
            >
                {show ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
        </div>
    )
}

export default PasswordInput