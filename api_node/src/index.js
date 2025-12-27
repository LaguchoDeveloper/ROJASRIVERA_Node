import express from "express"
import cors from "cors"
import clienteRoutes from "./routes/cliente.route.js"
import cafeRoutes from "./routes/cafe.route.js"
/*import pedidoRoutes from "./routes/pedido.route.js"*/

const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/cliente", clienteRoutes)
app.use("/api/cafe", cafeRoutes)
/*app.use("/api/pedido", pedidoRoutes)*/
app.listen(3000,()=>{console.log("Servidor Corriendo")}) 