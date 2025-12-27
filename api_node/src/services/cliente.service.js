import {pool} from "../db/db.js"
const getCliente =async (req, res)=> {
    const rows = await pool.query('call sp_getCliente(?,?)',[...Object.values(req.body)])
    return(rows[0])
}
const setCliente = async (req) => {
    const { id, nombres, correo, password } = req.body;
    const [rows] = await pool.query('call sp_setCliente(?,?,?,?)', [id, nombres, correo, password]);
    return rows[0];
}

const getClienteCodigo = async (req) => {
    const { correo } = req.body;
    const [rows] = await pool.query('call sp_getClienteCodigo(?)', [correo]);
    return rows[0];
}

const getClienteCodigoValidar = async (req) => {
    const { id, codigo } = req.body;
    const [rows] = await pool.query('call sp_getClienteCodigoValidar(?,?)', [id, codigo]);
    return rows[0];
}

export const service = { getCliente, setCliente, getClienteCodigo, getClienteCodigoValidar }