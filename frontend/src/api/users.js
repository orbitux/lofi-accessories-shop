import { apiUrl } from "./api"

export const updateProfile = async (data) => {
    const response = await apiUrl.patch('/users/profile', data)
    return response.data
}

export const changePassword = async (data) => {
    const response = await apiUrl.patch('/users/password', data)
    return response.data
}