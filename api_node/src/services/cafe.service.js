import { pool } from "../db/db.js"

const getCafes = async () => {
    const [rows] = await pool.query('call sp_getCafes()')
    return rows[0]
}

export const service = { getCafes }