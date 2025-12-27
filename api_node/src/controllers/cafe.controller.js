import { service } from "../services/cafe.service.js"

const getCafes = async (req, res) => {
    try {
        const data = await service.getCafes()
        res.json({ success: true, data, message: "Lista de Cafés" })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}

export const controller = { getCafes }