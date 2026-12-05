'use client'
import { deleteAddress, getAddresses } from '@/api/addresses'
import React, { useCallback, useEffect, useState } from 'react'
import AddressHeader from './AddressHeader'
import AddressBox from './AddressBox'
import Add_address from './Add_address'

const AddressesClient = () => {
    const [addresses, setAddresses] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [openModal, setOpenModal] = useState(false)
    const [selectedAddress, setSelectedAddress] = useState(false)
    const [deletingId, setDeletingId] = useState(null)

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
    const handleDelete = async (id) => {
        const confirmed = window.confirm('آیا از حذف این آدرس اطمینان دارید؟')
        if (!confirmed) return
        try {
            setDeletingId(id)
            await deleteAddress(id)
            setAddresses(prev => prev.filter(address => address.id !== id))
        } catch (error) {
            console.error('Delete address error:', error)

            window.alert(
                error.response?.data?.message ||
                'حذف آدرس با خطا مواجه شد'
            )
        } finally {
            setDeletingId(null)
        }
    }
    return (
        <div>
            <AddressHeader onAdd={handleAdd} />
            <AddressBox addresses={addresses} loading={loading} error={error} onRetry={fetchAddresses} onEdit={handleEdit} onDelete={handleDelete} deletingId={deletingId} />
            <Add_address openAddModal={openModal} setOpenAddModal={handleCloseModal} address={selectedAddress} onAddressCreated={fetchAddresses} />
        </div>
    )
}

export default AddressesClient