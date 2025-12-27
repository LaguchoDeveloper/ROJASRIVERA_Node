import { Router } from "express"
import { controller } from "../controllers/cliente.controller.js"
const router = Router()

router.post("/login", controller.getCliente) 
router.post("/registro", controller.setCliente)
router.post("/recuperar-codigo", controller.recuperarCodigo)
router.post("/validar-codigo", controller.validarCodigo)

export default router