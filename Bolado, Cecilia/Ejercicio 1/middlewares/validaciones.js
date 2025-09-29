import { body, param, validationResult } from "express-validator";

export const validarLados = [
  body("ladoA")
    .isFloat({ min: 0.1 })
    .withMessage("El lado debe ser un número mayor a 0"),
  body("ladoB")
    .isFloat({ min: 0.1 })
    .withMessage("El lado debe ser un número mayor a 0"),
];

export const validarId = [
  param("id")
    .isInt({ min: 1 })
    .withMessage("El id debe ser un número entero mayor a 0"),
];

export const validarErrores = (req, res, next) => {
  const validaciones = validationResult(req);
  if (!validaciones.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Falla de validación",
      errores: validaciones.array(),
    });
  }
  next();
};