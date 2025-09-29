import { body, param, validationResult  } from "express-validator";

export const validarId = [
  param("id")
    .isInt({ min: 1 })
    .withMessage("El id debe ser un número entero mayor a 0"),
];

export const validarMateria = [
  body("nombre")
    .isString()
    .withMessage("El nombre debe ser una cadena de texto")
    .notEmpty()
    .withMessage("El nombre no puede estar vacío"),
]
export const validarAlumno = [
  body("nombre")
    .isString()
    .withMessage("El nombre debe ser una cadena de texto")
    .isLength({ min: 3 })
    .withMessage("El nombre debe tener al menos 3 caracteres"),
];


export const validarNotas = [
  body("nota1")
    .isFloat({ min: 0, max: 10 })
    .withMessage("La nota1 debe ser un número entre 0 y 10"),
  body("nota2")
    .isFloat({ min: 0, max: 10 })
    .withMessage("La nota2 debe ser un número entre 0 y 10"),
  body("nota3")
    .isFloat({ min: 0, max: 10 })
    .withMessage("La nota3 debe ser un número entre 0 y 10"),
]

export const validarInscripcion = [
  body("alumnoId")
    .isInt({ min: 1 })  
    .withMessage("El id del alumno debe ser un número entero mayor a 0"),
  body("materiaId")
    .isInt({ min: 1 })  
    .withMessage("El id de la materia debe ser un número entero mayor a 0"),
    body("nota1")
    .optional()
    .isFloat({ min: 0, max: 10 })
    .withMessage("La nota1 debe ser un número entre 0 y 10"),
    body("nota2")
    .optional()
    .isFloat({ min: 0, max: 10 })
    .withMessage("La nota2 debe ser un número entre 0 y 10"),
    body("nota3")
    .optional()
    .isFloat({ min: 0, max: 10 })
    .withMessage("La nota3 debe ser un número entre 0 y 10"),
];

export const verificarValidaciones = (req, res, next) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() })
  }
  next()
}
