import jwt from "jsonwebtoken"
import Pacientes from "../models/señales.js"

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

        if (rol === "usuario" || rol === "admin") {
            const pacienteBDD = await Pacientes.findById(id).select("-contraseña").lean()
            if (!pacienteBDD) {
                return res.status(401).json({ msg: "Usuario no encontrado" })
            }
            req.pacienteHeader = pacienteBDD
            next()
        } else {
            return res.status(403).json({ msg: "Rol no autorizado" })
        }
    } catch (error) {
        console.log(error)
        return res.status(401).json({ msg: "Token inválido o expirado" })
    }
}


export {
    crearTokenJWT,
    verificarTokenJWT
}