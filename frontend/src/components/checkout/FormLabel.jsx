import React from 'react'

const FormLabel = ({ htmlFor, children, required = false }) => {
    return (
        <label htmlFor={htmlFor} className='mb-2 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700'>
            <span>{children}</span>
            {required && (
                <span className='text-rose-500' aria-hidden="true">
                    *
                </span>
            )}
        </label>
    )
}

export default FormLabel