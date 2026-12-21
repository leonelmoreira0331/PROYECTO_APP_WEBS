import Pacientes from "../models/señales.js";
import { sendMailToRegister, sendRecoveryMail } from "../helpers/sendMails.js";
import { createHash } from "node:crypto";
import { crearTokenJWT } from "../middlewares/JWT.js";

// REGISTRO
const registro = async (req, res) => {
    try {
        const { nombre, apellido, edad, cedula, celular, email, contraseña, fecha_nacimiento } = req.body;

        if (!nombre || !apellido || !edad || !cedula || !celular || !email || !contraseña) {
            return res.status(400).json({ msg: "Por favor, completa todos los campos." });
        }
        if (contraseña.length < 9) {
            return res.status(400).json({ msg: "La contraseña debe tener al menos 9 caracteres." });
        }
        if (!/^\d{10}$/.test(cedula) || !/^\d{10}$/.test(celular)) {
            return res.status(400).json({ msg: "La cédula y el celular deben tener 10 números." });
        }

        const verificarEmailBDD = await Pacientes.findOne({ email: email.toLowerCase() });
        if (verificarEmailBDD) {
            return res.status(409).json({ msg: "Este correo ya está registrado." });
        }

        const verificarCedulaBDD = await Pacientes.findOne({ cedula });
        if (verificarCedulaBDD) {
            return res.status(409).json({ msg: "Esta cédula ya está registrada." });
        }

        const nuevoPaciente = new Pacientes({
            nombre,
            apellido,
            edad,
            cedula,
            celular,
            email,
            contraseña,
            fecha_nacimiento: fecha_nacimiento || new Date()
        });

        nuevoPaciente.contraseña = await nuevoPaciente.encryptPassword(contraseña);
        const token = nuevoPaciente.createToken();
        await sendMailToRegister(email, token);
        await nuevoPaciente.save();

        res.status(201).json({ msg: "Verifica tu cuenta mediante correo" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Ocurrió un problema en el servidor. Inténtalo más tarde." });
    }
};

// CONFIRMAR CORREO
const confirmarMail = async (req, res) => {
    try {
        const { token } = req.params;

        const pacienteBDD = await Pacientes.findOne({ token });
        if (!pacienteBDD) {
            return res.status(404).json({ msg: "El enlace no es válido o tu cuenta ya fue confirmada." });
        }

        pacienteBDD.token = null;
        pacienteBDD.confirmEmail = true;
        await pacienteBDD.save();

        res.status(200).json({ msg: "¡Cuenta confirmada! Ya puedes iniciar sesión." });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Ocurrió un problema al confirmar tu cuenta." });
    }
};

// RECUPERACION DE CONTRASEÑA
const recuperarPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ msg: "Ingresa tu correo electrónico." });
        }

        const pacienteBDD = await Pacientes.findOne({
            email: email.trim().toLowerCase(),
            status: true,
            confirmEmail: true
        });

        if (pacienteBDD) {
            const token = pacienteBDD.createResetPasswordToken();
            await pacienteBDD.save();
            await sendRecoveryMail(pacienteBDD.email, token);
        }

        res.status(200).json({ msg: "Si el correo existe, te enviamos un enlace para cambiar tu contraseña." });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "No pudimos procesar tu solicitud. Inténtalo de nuevo." });
    }
};

// VERIFICAR TOKEN DE RECUPERACION
const verificarTokenPassword = async (req, res) => {
    try {
        const { token } = req.params;
        if (!token) {
            return res.status(400).json({ msg: "El enlace no es válido." });
        }

        const tokenHash = createHash("sha256").update(token).digest("hex");

        const pacienteBDD = await Pacientes.findOne({
            resetPasswordToken: tokenHash,
            resetPasswordExpires: { $gt: new Date() },
            status: true,
            confirmEmail: true
        });

        if (!pacienteBDD) {
            return res.status(400).json({ msg: "El enlace no es válido o ya venció." });
        }

        res.status(200).json({ msg: "Enlace válido." });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Ocurrió un problema al revisar el enlace." });
    }
};

// RESTABLECER CONTRASEÑA
const restablecerPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { contraseña, confirmarContraseña } = req.body;

        if (!contraseña || !confirmarContraseña) {
            return res.status(400).json({ msg: "Por favor, completa todos los campos." });
        }
        if (contraseña !== confirmarContraseña) {
            return res.status(400).json({ msg: "Las contraseñas no coinciden." });
        }
        if (contraseña.length < 9) {
            return res.status(400).json({ msg: "La contraseña debe tener al menos 9 caracteres." });
        }

        const tokenHash = createHash("sha256").update(token).digest("hex");

        const pacienteBDD = await Pacientes.findOne({
            resetPasswordToken: tokenHash,
            resetPasswordExpires: { $gt: new Date() },
            status: true,
            confirmEmail: true
        });

        if (!pacienteBDD) {
            return res.status(400).json({ msg: "El enlace no es válido o ya venció." });
        }

        pacienteBDD.contraseña = await pacienteBDD.encryptPassword(contraseña);
        pacienteBDD.resetPasswordToken = null;
        pacienteBDD.resetPasswordExpires = null;
        await pacienteBDD.save();

        res.status(200).json({ msg: "¡Contraseña actualizada! Ya puedes iniciar sesión." });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "No pudimos cambiar tu contraseña. Inténtalo de nuevo." });
    }
};

// LOGIN CON JWT
const login = async (req, res) => {
    try {
        const { email, contraseña } = req.body;

        if (!email || !contraseña) {
            return res.status(400).json({ msg: "Por favor, ingresa tu correo y contraseña." });
        }

        const pacienteBDD = await Pacientes.findOne({ email: email.toLowerCase() }).select("-status -__v");
        if (!pacienteBDD) {
            return res.status(404).json({ msg: "No existe una cuenta con este correo." });
        }
        if (!pacienteBDD.confirmEmail) {
            return res.status(403).json({ msg: "Debes confirmar tu correo antes de entrar." });
        }

        const verificarPassword = await pacienteBDD.matchPassword(contraseña);
        if (!verificarPassword) {
            return res.status(401).json({ msg: "Contraseña incorrecta." });
        }

        const { _id, nombre, apellido, rol } = pacienteBDD;
        const token = crearTokenJWT(pacienteBDD._id, pacienteBDD.rol);

        res.status(200).json({
            msg: `¡Bienvenido, ${nombre}!`,
            token,
            _id,
            nombre,
            apellido,
            email: pacienteBDD.email,
            rol
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Ocurrió un problema en el servidor. Inténtalo más tarde." });
    }
};

// PERFIL PROTEGIDO
const perfil = (req, res) => {
    try {
        const { token, confirmEmail, resetPasswordToken, resetPasswordExpires, createdAt, updatedAt, __v, ...datosPerfil } = req.pacienteHeader;
        res.status(200).json(datosPerfil);
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Error en el servidor al obtener el perfil." });
    }
};

// ACTUALIZAR PERFIL DEL USUARIO
const actualizarPerfil = async (req, res) => {
    try {
        const { nombre, apellido, celular, fecha_nacimiento } = req.body;
        const id = req.pacienteHeader._id;

        if (!nombre || !apellido || !celular || !fecha_nacimiento) {
            return res.status(400).json({ msg: "Por favor, completa todos los campos." });
        }
        if (!/^\d{10}$/.test(celular)) {
            return res.status(400).json({ msg: "El celular debe tener 10 números." });
        }

        const fechaNacimiento = new Date(fecha_nacimiento);
        const hoy = new Date();
        if (isNaN(fechaNacimiento.getTime()) || fechaNacimiento > hoy) {
            return res.status(400).json({ msg: "Ingresa una fecha de nacimiento válida." });
        }

        let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
        const mes = hoy.getMonth() - fechaNacimiento.getMonth();
        if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
            edad--;
        }

        const pacienteActualizado = await Pacientes.findByIdAndUpdate(
            id,
            {
                nombre: nombre.trim(),
                apellido: apellido.trim(),
                celular,
                fecha_nacimiento: fechaNacimiento,
                edad
            },
            { new: true }
        ).select("nombre apellido celular email cedula fecha_nacimiento edad rol");

        if (!pacienteActualizado) {
            return res.status(404).json({ msg: "Usuario no encontrado." });
        }

        res.status(200).json({
            msg: "¡Perfil actualizado correctamente!",
            usuario: pacienteActualizado
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Ocurrió un problema al actualizar el perfil." });
    }
};

// CAMBIAR CONTRASEÑA DESDE EL PERFIL
const cambiarPassword = async (req, res) => {
    try {
        const { contraseñaActual, nuevaContraseña, confirmarContraseña } = req.body;

        if (!contraseñaActual || !nuevaContraseña || !confirmarContraseña) {
            return res.status(400).json({ msg: "Completa todos los campos." });
        }
        if (nuevaContraseña.length < 9) {
            return res.status(400).json({ msg: "La contraseña debe tener al menos 9 caracteres." });
        }
        if (nuevaContraseña !== confirmarContraseña) {
            return res.status(400).json({ msg: "Las contraseñas no coinciden." });
        }

        const pacienteBDD = await Pacientes.findById(req.pacienteHeader._id);
        if (!pacienteBDD) {
            return res.status(404).json({ msg: "Usuario no encontrado." });
        }

        const verificarPassword = await pacienteBDD.matchPassword(contraseñaActual);
        if (!verificarPassword) {
            return res.status(400).json({ msg: "La contraseña actual es incorrecta." });
        }

        if (await pacienteBDD.matchPassword(nuevaContraseña)) {
            return res.status(400).json({ msg: "La nueva contraseña debe ser diferente." });
        }

        pacienteBDD.contraseña = await pacienteBDD.encryptPassword(nuevaContraseña);
        pacienteBDD.resetPasswordToken = null;
        pacienteBDD.resetPasswordExpires = null;
        await pacienteBDD.save();

        res.status(200).json({ msg: "¡Contraseña actualizada correctamente!" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Ocurrió un problema al cambiar la contraseña." });
    }
};

export {
    registro,
    confirmarMail,
    recuperarPassword,
    verificarTokenPassword,
    restablecerPassword,
    login,
    perfil,
    actualizarPerfil,
    cambiarPassword
};