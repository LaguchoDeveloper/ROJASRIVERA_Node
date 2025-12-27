import { Router } from "express"
import { controller } from "../controllers/cafe.controller.js"
const router = Router()

router.get("/", controller.getCafes)

export default router