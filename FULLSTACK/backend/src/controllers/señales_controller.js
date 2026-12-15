import Pacientes from "../models/señales.js";
import { sendMailToRegister, sendRecoveryMail } from "../helpers/sendMails.js";
import { createHash } from "node:crypto";
import { crearTokenJWT } from "../middlewares/JWT.js";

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

        if (typeof email !== "string" || !email.trim()) {
            return res.status(400).json({
                msg: "Ingresa tu correo electrónico."
            });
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

        return res.status(200).json({
            msg: "Si el correo existe, te enviamos un enlace para cambiar tu contraseña."
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            msg: "No pudimos procesar tu solicitud. Inténtalo de nuevo."
        });
    }
};

// VERIFICAR TOKEN DE RECUPERACION
const verificarTokenPassword = async (req, res) => {
    try {
        const { token } = req.params;

        if (!token || !/^[a-f0-9]{64}$/.test(token)) {
            return res.status(400).json({
                msg: "El enlace no es válido."
            });
        }

        const tokenHash = createHash("sha256")
            .update(token)
            .digest("hex");

        const pacienteBDD = await Pacientes.findOne({
            resetPasswordToken: tokenHash,
            resetPasswordExpires: { $gt: new Date() },
            status: true,
            confirmEmail: true
        });

        if (!pacienteBDD) {
            return res.status(400).json({
                msg: "El enlace no es válido o ya venció."
            });
        }

        return res.status(200).json({
            msg: "Enlace válido."
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            msg: "Ocurrió un problema al revisar el enlace."
        });
    }
};

// RESTABLECER CONTRASEÑA
const restablecerPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { contraseña, confirmarContraseña } = req.body;

        if (
            typeof contraseña !== "string" ||
            typeof confirmarContraseña !== "string" ||
            !contraseña.trim()
        ) {
            return res.status(400).json({
                msg: "Por favor, completa todos los campos."
            });
        }

        if (contraseña !== confirmarContraseña) {
            return res.status(400).json({
                msg: "Las contraseñas no coinciden."
            });
        }

        if (contraseña.length < 9) {
            return res.status(400).json({
                msg: "La contraseña debe tener al menos 9 caracteres."
            });
        }

        if (Buffer.byteLength(contraseña, "utf8") > 72) {
            return res.status(400).json({
                msg: "La contraseña es demasiado larga."
            });
        }

        if (!token || !/^[a-f0-9]{64}$/.test(token)) {
            return res.status(400).json({
                msg: "El enlace no es válido."
            });
        }

        const tokenHash = createHash("sha256")
            .update(token)
            .digest("hex");

        const pacienteBDD = await Pacientes.findOne({
            resetPasswordToken: tokenHash,
            resetPasswordExpires: { $gt: new Date() },
            status: true,
            confirmEmail: true
        });

        if (!pacienteBDD) {
            return res.status(400).json({
                msg: "El enlace no es válido o ya venció."
            });
        }

        const nuevaPassword = await pacienteBDD.encryptPassword(contraseña);

        const pacienteActualizado = await Pacientes.findOneAndUpdate(
            {
                _id: pacienteBDD._id,
                resetPasswordToken: tokenHash,
                resetPasswordExpires: { $gt: new Date() },
                status: true,
                confirmEmail: true
            },
            {
                $set: {
                    contraseña: nuevaPassword,
                    resetPasswordToken: null,
                    resetPasswordExpires: null
                }
            }
        );

        if (!pacienteActualizado) {
            return res.status(400).json({
                msg: "Este enlace ya venció o ya fue usado."
            });
        }

        return res.status(200).json({
            msg: "¡Contraseña actualizada! Ya puedes iniciar sesión."
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            msg: "No pudimos cambiar tu contraseña. Inténtalo de nuevo."
        });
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
        const { nombre, apellido, celular, fecha_nacimiento } = req.body || {};

        const id = req.pacienteHeader._id;

        // Validar campos obligatorios
        if (
            typeof nombre !== "string" ||
            typeof apellido !== "string" ||
            typeof celular !== "string" ||
            !nombre.trim() ||
            !apellido.trim() ||
            !fecha_nacimiento
        ) {
            return res.status(400).json({
                msg: "Por favor, completa todos los campos."
            });
        }

        // Validar celular
        if (!/^\d{10}$/.test(celular)) {
            return res.status(400).json({
                msg: "El celular debe tener 10 números."
            });
        }

        // Validar fecha de nacimiento
        const fechaNacimiento = new Date(fecha_nacimiento);
        const hoy = new Date();

        if (
            typeof fecha_nacimiento !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(fecha_nacimiento) ||
            isNaN(fechaNacimiento.getTime()) ||
            fechaNacimiento.toISOString().slice(0, 10) !== fecha_nacimiento ||
            fechaNacimiento > hoy
        ) {
            return res.status(400).json({
                msg: "Ingresa una fecha de nacimiento válida."
            });
        }

        // Calcular automáticamente la edad
        let edad = hoy.getUTCFullYear() -
            fechaNacimiento.getUTCFullYear();

        const mes = hoy.getUTCMonth() -
            fechaNacimiento.getUTCMonth();

        if (
            mes < 0 ||
            (mes === 0 &&
                hoy.getUTCDate() < fechaNacimiento.getUTCDate())
        ) {
            edad--;
        }

        // Actualizar los datos del usuario autenticado
        const pacienteActualizado = await Pacientes.findOneAndUpdate(
            {
                _id: id,
                status: true,
                confirmEmail: true
            },
            {
                $set: {
                    nombre: nombre.trim(),
                    apellido: apellido.trim(),
                    celular,
                    fecha_nacimiento: fechaNacimiento,
                    edad
                }
            },
            {
                new: true,
                runValidators: true
            }
        ).select("nombre apellido celular email cedula fecha_nacimiento edad rol");

        if (!pacienteActualizado) {
            return res.status(404).json({
                msg: "Usuario no encontrado."
            });
        }

        return res.status(200).json({
            msg: "¡Perfil actualizado correctamente!",
            usuario: pacienteActualizado
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            msg: "Ocurrió un problema al actualizar el perfil."
        });
    }
};
// CAMBIAR CONTRASEÑA DESDE EL PERFIL
const cambiarPassword = async (req, res) => {
    try {
        const {
            contraseñaActual,
            nuevaContraseña,
            confirmarContraseña
        } = req.body || {};

        // Validar campos
        if (
            typeof contraseñaActual !== "string" ||
            typeof nuevaContraseña !== "string" ||
            typeof confirmarContraseña !== "string" ||
            !contraseñaActual.trim() ||
            !nuevaContraseña.trim() ||
            !confirmarContraseña.trim()
        ) {
            return res.status(400).json({
                msg: "Completa todos los campos."
            });
        }

        // Validar longitud
        if (nuevaContraseña.length < 9) {
            return res.status(400).json({
                msg: "La contraseña debe tener al menos 9 caracteres."
            });
        }

        if (Buffer.byteLength(nuevaContraseña, "utf8") > 72) {
            return res.status(400).json({
                msg: "La contraseña es demasiado larga."
            });
        }

        // Validar coincidencia
        if (nuevaContraseña !== confirmarContraseña) {
            return res.status(400).json({
                msg: "Las contraseñas no coinciden."
            });
        }

        // Buscar usuario autenticado
        const pacienteBDD = await Pacientes.findOne({
            _id: req.pacienteHeader._id,
            status: true,
            confirmEmail: true
        });

        if (!pacienteBDD) {
            return res.status(404).json({
                msg: "Usuario no encontrado."
            });
        }

        // Verificar contraseña actual
        const verificarPassword =
            await pacienteBDD.matchPassword(contraseñaActual);

        if (!verificarPassword) {
            return res.status(400).json({
                msg: "La contraseña actual es incorrecta."
            });
        }

        // Evitar utilizar la misma contraseña
        if (await pacienteBDD.matchPassword(nuevaContraseña)) {
            return res.status(400).json({
                msg: "La nueva contraseña debe ser diferente."
            });
        }

        // Cifrar nueva contraseña
        pacienteBDD.contraseña =
            await pacienteBDD.encryptPassword(nuevaContraseña);

        // Invalidar enlaces de recuperación
        pacienteBDD.resetPasswordToken = null;
        pacienteBDD.resetPasswordExpires = null;

        // Guardar en MongoDB
        await pacienteBDD.save();

        return res.status(200).json({
            msg: "¡Contraseña actualizada correctamente!"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            msg: "Ocurrió un problema al cambiar la contraseña."
        });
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