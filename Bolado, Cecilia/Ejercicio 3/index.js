import express from "express"
import alumnosRouter from "./routes/alumnos.js"
import materiasRouter from "./routes/materias.js"
import { conectarDB } from "./config/db.js"

const app = express()
const port = 3000

conectarDB()

app.use(express.json())

app.get("/", (req,res) => {
    res.send("Hola Mundo")
})

app.use("/materias", materiasRouter)
app.use("/alumnos", alumnosRouter)

app.listen(port, () => {
    console.log(`Servidor corriendo: http://localhost:${port}`)
})