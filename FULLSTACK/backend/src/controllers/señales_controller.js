import Pacientes from "../models/señales.js";
import { sendMailToRegister, sendRecoveryMail } from "../helpers/sendMails.js";
import { createHash } from "node:crypto";

const registro = async (req, res) => {
    try {
        const { nombre, apellido, edad, cedula, celular, email, contraseña, fecha_nacimiento } = req.body;

        if (!nombre || !apellido || !edad || !cedula || !celular || !email || !contraseña) {
            return res.status(400).json({ msg: "Lo sentimos, debes llenar todos los datos" });
        }
        if (contraseña.length < 9) {
            return res.status(400).json({ msg: "La contraseña debe tener minimo 9 caracteres." });
        }
        if (!/^\d{10}$/.test(cedula) || !/^\d{10}$/.test(celular)) {
            return res.status(400).json({ msg: "La cedula y el celular deben tener 10 digitos." });
        }
        const verificarEmailBDD = await Pacientes.findOne({ email: email.toLowerCase() });
        if (verificarEmailBDD) {
            return res.status(409).json({ msg: "Lo sentimos, el email ya se encuentra registrado" });
        }
        const verificarCedulaBDD = await Pacientes.findOne({ cedula });
        if (verificarCedulaBDD) {
            return res.status(409).json({ msg: "Lo sentimos, la cedula ya se encuentra registrada" });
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
        const token = nuevoPaciente.createToken()
        await sendMailToRegister(email, token)
        await nuevoPaciente.save();

        res.status(201).json({ msg: "Registro exitoso" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Error en el servidor" });
    }
};

const confirmarMail = async (req, res) => {
    try {
        const{token} = req.params

        const pacienteBDD = await Pacientes.findOne({token})
        if (!pacienteBDD) return res.status(404).json({msg:"Token invalido o cuenta ya registrada"})

        pacienteBDD.token = null
        pacienteBDD.confirmEmail = true
        await pacienteBDD.save()

        res.status(200).json({ msg: "Cuenta confirmada correctamente" })

    } catch(error){
        console.log(error)
        res.status(500).json({ msg: `❌ Error en el servidor - ${error}` })
    }
}
// RECUPERACION DE CONTRASEÑA

const recuperarPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (typeof email !== "string" || !email.trim()) {
            return res.status(400).json({
                msg: "Debes ingresar tu correo electrónico"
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
            msg: "Si el correo está registrado, recibirás un enlace para recuperar tu contraseña"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            msg: "Error al procesar la solicitud"
        });
    }
};
// VERIFICAR TOKEN DE RECUPERACION

const verificarTokenPassword = async (req, res) => {
    try {
        const { token } = req.params;

        if (!token || !/^[a-f0-9]{64}$/.test(token)) {
            return res.status(400).json({
                msg: "Token inválido"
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
                msg: "El enlace es inválido o ha expirado"
            });
        }

        return res.status(200).json({
            msg: "Token válido"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            msg: "Error al verificar el token"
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
                msg: "Debes llenar todos los campos"
            });
        }

        if (contraseña !== confirmarContraseña) {
            return res.status(400).json({
                msg: "Las contraseñas no coinciden"
            });
        }

        if (contraseña.length < 9) {
            return res.status(400).json({
                msg: "La contraseña debe tener mínimo 9 caracteres"
            });
        }

        if (Buffer.byteLength(contraseña, "utf8") > 72) {
            return res.status(400).json({
                msg: "La contraseña supera la longitud permitida"
            });
        }

        if (!token || !/^[a-f0-9]{64}$/.test(token)) {
            return res.status(400).json({
                msg: "Token inválido"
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
                msg: "El enlace es inválido o ha expirado"
            });
        }

        const nuevaPassword = await pacienteBDD.encryptPassword(
            contraseña
        );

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
                msg: "El enlace ha expirado o ya fue utilizado"
            });
        }

        return res.status(200).json({
            msg: "Contraseña actualizada correctamente"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            msg: "Error al restablecer la contraseña"
        });
    }
};
export {
    registro,
    confirmarMail,
    recuperarPassword,
    verificarTokenPassword,
    restablecerPassword
};
