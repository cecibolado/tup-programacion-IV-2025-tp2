import express from "express"
import rectangulosRouter from "./routes/rectangulos.js"
import { conectarDB } from "./config/db.js"

const app = express()
const port = 3000

conectarDB()

app.use(express.json())

app.get("/", (req,res) => {
    res.send("Hola Mundo")
})

app.use("/rectangulos", rectangulosRouter)

app.listen(port, () => {
    console.log(`Servidor corriendo: http://localhost:${port}`)
})