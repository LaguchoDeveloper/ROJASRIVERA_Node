import{service} from "../services/cliente.service.js"
const getCliente = async (req, res) => {
    try {
        const rows = await service.getCliente(req)
        const success = rows.length > 0
        const data = success ? rows[0] : null
        const message = success ? "Cliente encontrado" : "Cliente no registrado"
        res.json({ success, data, message })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}
const setCliente = async (req, res) => {
    try {
        const rows = await service.setCliente(req);
        const error = rows[0]?.error; 
        if(error){
             return res.json({ success: false, message: error });
        }
        res.json({ success: true, data: rows[0], message: "Operación exitosa" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

const recuperarCodigo = async (req, res) => {
    try {
        const rows = await service.getClienteCodigo(req);
        const error = rows[0]?.error;
        if(error) return res.json({ success: false, message: error });
        
        res.json({ success: true, data: rows[0], message: "Código generado" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

const validarCodigo = async (req, res) => {
    try {
        const rows = await service.getClienteCodigoValidar(req);
        const minutos = rows[0]?.minutos;
        
        const success = minutos !== null && minutos >= 0;
        const message = success ? "Código válido" : "Código expirado o incorrecto";
        
        res.json({ success, message });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

export const controller = { getCliente, setCliente, recuperarCodigo, validarCodigo }