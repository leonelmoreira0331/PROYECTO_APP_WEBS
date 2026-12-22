import jwt from "jsonwebtoken"
import Pacientes from "../models/señales.js"
import Usuario from "../models/usuario.js"

const crearTokenJWT = (id, rol) => {
    return jwt.sign({ id, rol }, process.env.JWT_SECRET, { expiresIn: "1d" })
}

const verificarTokenJWT = async (req, res, next) => {
    try {
        const { authorization } = req.headers

        if (!authorization) {
            return res.status(401).json({ msg: "Acceso denegado: token no proporcionado" })
        }

        const token = authorization.split(" ")[1]
        const { id, rol } = jwt.verify(token, process.env.JWT_SECRET)

        if (!["usuario", "admin", "estudiante"].includes(rol)) {
            return res.status(403).json({ msg: "Rol no autorizado" })
        }
        req.Modelo = rol === "estudiante" ? Usuario : Pacientes
        const cuenta = await req.Modelo.findById(id).select("-contraseña").lean()
        if (!cuenta) {
            return res.status(401).json({ msg: "Usuario no encontrado" })
        }
        req.pacienteHeader = cuenta
        next()
    } catch (error) {
        console.log(error)
        return res.status(401).json({ msg: "Token inválido o expirado" })
    }
}

const soloAdmin = (req, res, next) => {
    if (req.pacienteHeader.rol !== "admin") {
        return res.status(403).json({ msg: "Solo un administrador puede registrar usuarios." })
    }
    next()
}

export {
    crearTokenJWT,
    verificarTokenJWT,
    soloAdmin
}