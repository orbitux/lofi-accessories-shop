import { apiUrl } from "./api";

// Get all addresses of current user
export const getAddresses = async () => {
    const response = await apiUrl.get('/addresses', {
        withCredentials: true
    })
    return response.data
}

// Get one address
export const getAddress = async (id) => {
    const response = await apiUrl.get(`/addresses/${id}`, {
        withCredentials: true
    })
    return response.data
}

// Create address
export const createAddress = async (data) => {
    const response = await apiUrl.post(`/addresses`, data, {
        withCredentials: true
    })
    return response.data
}

// Update address
export const updateAddress = async (id, data) => {
    const response = await apiUrl.patch(`/addresses/${id}`, data, {
        withCredentials: true
    })
    return response.data
}

// Delete address
export const deleteAddress = async (id) => {
    const response = await apiUrl.delete(`/addresses/${id}`, {
        withCredentials: true
    })
    return response.data
}