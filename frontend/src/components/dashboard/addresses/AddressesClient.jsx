'use client'
import { deleteAddress, getAddresses } from '@/api/addresses'
import React, { useCallback, useEffect, useState } from 'react'
import AddressHeader from './AddressHeader'
import AddressBox from './AddressBox'
import Add_address from './Add_address'
import { toast } from 'sonner'
import { Loader2, Trash, Trash2 } from 'lucide-react'
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

const AddressesClient = () => {
    const [addresses, setAddresses] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [openModal, setOpenModal] = useState(false)
    const [selectedAddress, setSelectedAddress] = useState(false)
    const [deletingId, setDeletingId] = useState(null)
    const [confirmDeleteId, setConfirmDeleteId] = useState(null)
    const fetchAddresses = useCallback(async () => {
        try {
            setLoading(true)
            setError('')
            const data = await getAddresses()
            setAddresses(Array.isArray(data) ? data : [])
        } catch (error) {
            console.error('Fetch addresses error:', error)
            setError(
                error.response?.data?.message ||
                'دریافت آدرس‌ها با خطا مواجه شد'
            )
        } finally {
            setLoading(false)
        }
    }, [])
    useEffect(() => {
        fetchAddresses()
    }, [fetchAddresses])

    const handleAdd = () => {
        setSelectedAddress(null)
        setOpenModal(true)
    }
    const handleEdit = (address) => {
        setSelectedAddress(address)
        setOpenModal(true)
    }
    const handleCloseModal = () => {
        setOpenModal(false)
        setSelectedAddress(null)
    }
    const handleDelete = (id) => {
        setConfirmDeleteId(id)
    }
    const handleConfirmDelete = async () => {
        if (confirmDeleteId === null || deletingId !== null) return
        const id = confirmDeleteId
        try {
            setDeletingId(id)
            await deleteAddress(id)
            setAddresses(prev => prev.filter(address => address.id !== id))
            setConfirmDeleteId(null)
            toast.success('آدرس با موفقیت حذف شد', {
                icon: <Trash size={14} />,
                duration: 5000,
            })
        } catch (error) {
            console.error('Delete address error:', error)

            toast.error(
                error.response?.data?.message ||
                'حذف آدرس با خطا مواجه شد'
            )
        } finally {
            setDeletingId(null)
        }
    }
    const selectedAddressData = addresses.find(address => address.id === confirmDeleteId)
    return (
        <div>
            <AddressHeader onAdd={handleAdd} />
            <AddressBox addresses={addresses} loading={loading} error={error} onRetry={fetchAddresses} onEdit={handleEdit} onDelete={handleDelete} deletingId={deletingId} />
            <Add_address openAddModal={openModal} setOpenAddModal={handleCloseModal} address={selectedAddress} onAddressCreated={fetchAddresses} />
            <AlertDialog open={confirmDeleteId !== null}
                onOpenChange={(open) => {
                    if (!open && deletingId === null) {
                        setConfirmDeleteId(null)
                    }
                }}
            >
                <AlertDialogContent dir="rtl" className='rounded-2xl sm:max-w-md'>
                    <AlertDialogHeader>
                        <div className='mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500'>
                            <Trash2 size={23} />
                        </div>
                        <AlertDialogTitle className='text-right text-lg font-bold'>
                            حذف آدرس
                        </AlertDialogTitle>
                        <AlertDialogDescription className='text-right text-sm leading-7'>
                            آیا از حذف این آدرس اطمینان دارید؟
                            {selectedAddressData?.title && (
                                <span className='mt-2 block font-semibold text-gray-700'>{selectedAddressData.title}</span>
                            )}
                            <span className='mt-2 block text-xs text-red-500'>این عمل قابل بازگشت نیست</span>
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className='mt-4 flex-row-reverse gap-2 sm:justify-start'>
                        <Button
                            type="button"
                            variant='destructive'
                            onClick={handleConfirmDelete}
                            disabled={deletingId !== null}
                            className="rounded-xl"
                        >
                            {deletingId !== null ? (
                                <>
                                    <Loader2 className='ml-2 h-4 w-4 animate-spin' />
                                    درحال حذف...
                                </>
                            ) : (
                                <>
                                    <Trash2 className='ml-2 h-4 w-4' />
                                    بله, حذف شود
                                </>
                            )}
                        </Button>
                        <AlertDialogCancel disabled={deletingId !== null} className='mt-0 rounded-xl'>
                            انصراف
                        </AlertDialogCancel>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}

export default AddressesClient