import express from "express"
import { db } from "../config/db.js"
import { validarLados, validarId, validarErrores } from "../middlewares/validaciones.js";

export const router = express.Router();

const calcularSuperficie = (ladoA, ladoB) => {
  return ladoA * ladoB
}

const calcularPerimetro = (ladoA, ladoB) => {
  return 2 * (ladoA + ladoB)
}

router.get("/", async (req, res) => {
  const sql = "SELECT * FROM rectangulos";
  const [rows] = await db.execute(sql);
  res.json({ 
    success: true, 
    data: rows
  });
})

router.get("/:id", validarId, validarErrores, async (req, res) => {
  const { id } = req.params;
  const sql = "SELECT * FROM rectangulos WHERE id = ?";
  const [rows] = await db.execute(sql, [id]);
  if (rows.length === 0) {
    return res.status(404).json({
      success: false,
      message: "No se encontró el rectángulo",
    });
  }
  res.json({ 
    success: true, 
    data: rows[0] 
  });
})

router.post("/", validarLados, validarErrores, async (req, res) => {
  const { ladoA, ladoB } = req.body;
  const perimetro = calcularPerimetro(ladoA, ladoB);
  const superficie = calcularSuperficie(ladoA, ladoB);
  const sql = "INSERT INTO rectangulos (ladoA, ladoB, perimetro, superficie) VALUES (?,?,?,?)";
  const [result] = await db.execute(sql, [ladoA, ladoB, perimetro, superficie]);
  res.status(201).json({
    success: true,
    data: { id: result.insertId, ladoA, ladoB, perimetro, superficie },
  });
})

router.put("/:id", validarId, validarLados, validarErrores, async (req, res) => {
  const { id } = req.params;
  const { ladoA, ladoB } = req.body;
  const perimetro = calcularPerimetro(ladoA, ladoB);
  const superficie = calcularSuperficie(ladoA, ladoB);
  const sql = "UPDATE rectangulos SET ladoA=?, ladoB=?, perimetro=?, superficie=? WHERE id=?";
  const [result] = await db.execute(sql, [ladoA, ladoB, perimetro, superficie, id]);
  if (result.affectedRows === 0) {
    return res.status(404).json({
      success: false,
      message: "No se encontró el rectángulo",
    });
  }
  res.json({
    success: true,
    data: { id, ladoA, ladoB, perimetro, superficie },
  });
})

router.delete("/:id", validarId, validarErrores, async (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM rectangulos WHERE id=?";
  const [result] = await db.execute(sql, [id]);
  if (result.affectedRows === 0) {
    return res.status(404).json({
      success: false,
      message: "No se encontró el rectángulo",
    });
  }
  res.json({ 
    success: true, 
    data: id 
  });
})

export default router;

