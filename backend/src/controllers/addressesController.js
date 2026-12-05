import { deleteAddressService, getAddressesService, getAllAddressesService, postAddressService, updateAddressService } from "../services/addressesService.js"
// Get all addresses of the authenticated user
export const getAllAddressesController = async (req, res) => {
    try {
        const userId = req.user.id
        const result = await getAllAddressesService(userId)
        res.status(200).json(result)
    } catch (error) {
        console.error("get addresses error", error)
        res.status(404).json({
            message: "failed to fetch data"
        })
    }
}
// Get one address
export const getAddressesController = async (req, res) => {
    try {
        const { id } = req.params
        const userId = req.user.id
        const result = await getAddressesService(id, userId)
        if (!result) {
            return res.status(404).json({
                message: "Address not found"
            })
        }
        res.status(200).json(result)
    } catch (error) {
        console.error("Get address error:", error)
        res.status(404).json({
            message: "failed to fetch address"
        })
    }
}
// create address
export const postAddressController = async (req, res) => {
    try {
        const { title, recipient_name, phone, province, city, address, postal_code, plaque, unit } = req.body
        const userId = req.user.id
        const result = await postAddressService(userId, title, recipient_name, phone, province, city, address, postal_code, plaque, unit)
        res.status(201).json(result)
    } catch (error) {
        console.error("create address error: ", error)
        res.status(500).json({
            message: "failed to create data"
        })
    }
}
// update address
export const updateAddressController = async (req, res) => {
    try {
        const { id } = req.params
        const { title, recipient_name, phone, province, city, address, postal_code, plaque, unit } = req.body
        const userId = req.user.id
        const result = await updateAddressService(id, userId, title, recipient_name, phone, province, city, address, postal_code, plaque, unit)
        if (!result) {
            return res.status(404).json({
                message: "Address not found"
            })
        }
        res.status(200).json(result)
    } catch (error) {
        console.error("Update address error:", error)
        res.status(500).json({
            message: "failed to update address"
        })
    }
}
// delete address
export const deleteAddressController = async (req, res) => {
    try {
        const { id } = req.params
        const userId = req.user.id
        const result = await deleteAddressService(id, userId)
        if (!result) {
            return res.status(404).json({
                message: "Address not found"
            })
        }
        res.status(200).json({
            message: "Address deleted successfully",
            address: result
        })
    } catch (error) {
        console.error("Delete address error:", error)
        res.status(500).json({
            message: "failed to delete address"
        })
    }

}