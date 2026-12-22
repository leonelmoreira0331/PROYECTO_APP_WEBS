import Usuario from "../models/usuario.js";
import Pacientes from "../models/señales.js";
import { sendMailToStudent } from "../helpers/sendMails.js";
import { randomBytes } from "node:crypto";
import { unlink } from "node:fs/promises";
import { v2 as cloudinary } from "cloudinary";

// Calcula la edad a partir de la fecha de nacimiento
const calcularEdad = (nacimiento) => {
    const hoy = new Date();
    let edad = hoy.getUTCFullYear() - nacimiento.getUTCFullYear();
    const mes = hoy.getUTCMonth() - nacimiento.getUTCMonth();
    if (mes < 0 || (mes === 0 && hoy.getUTCDate() < nacimiento.getUTCDate())) edad--;
    return edad;
};

// REGISTRO DE USUARIO DESDE EL DASHBOARD
const registrarUsuario = async (req, res) => {
    const foto = req.files?.avatar;
    let avatarID = null;
    let nuevoUsuario = null;

    try {
        const { nombre, apellido, cedula, celular, fecha_nacimiento, nivel_señas, mano_dominante, observacion } = req.body || {};
        const email = req.body?.email?.trim().toLowerCase();

        if (!nombre || !apellido || !cedula || !celular || !email || !fecha_nacimiento || !nivel_señas || !mano_dominante) {
            return res.status(400).json({ msg: "Completa todos los campos obligatorios." });
        }
        if (!/^\d{10}$/.test(cedula) || !/^\d{10}$/.test(celular)) {
            return res.status(400).json({ msg: "La cédula y el celular deben tener 10 números." });
        }

        const nacimiento = new Date(fecha_nacimiento);
        if (isNaN(nacimiento.getTime()) || nacimiento > new Date()) {
            return res.status(400).json({ msg: "Ingresa una fecha de nacimiento válida." });
        }
        if (foto && !foto.mimetype.startsWith("image/")) {
            return res.status(400).json({ msg: "La foto debe ser una imagen." });
        }

        const filtro = { $or: [{ email }, { cedula }] };
        if (await Pacientes.findOne(filtro) || await Usuario.findOne(filtro)) {
            return res.status(409).json({ msg: "El correo o la cédula ya están registrados." });
        }

        const password = randomBytes(9).toString("base64url");

        nuevoUsuario = new Usuario({
            nombre,
            apellido,
            cedula,
            celular,
            email,
            fecha_nacimiento: nacimiento,
            edad: calcularEdad(nacimiento),
            nivel_señas,
            mano_dominante,
            observacion,
            creadoPor: req.pacienteHeader._id
        });
        nuevoUsuario.contraseña = await nuevoUsuario.encryptPassword(password);
        await nuevoUsuario.validate();

        // Subir la foto a Cloudinary
        if (foto) {
            const subida = await cloudinary.uploader.upload(foto.tempFilePath, {
                folder: "senas/usuarios"
            });
            avatarID = subida.public_id;
            nuevoUsuario.avatar = subida.secure_url;
            nuevoUsuario.avatarID = avatarID;
        }

        await nuevoUsuario.save();
        await sendMailToStudent(email, password);

        res.status(201).json({ msg: "Usuario registrado. Sus datos de acceso fueron enviados por correo." });

    } catch (error) {
        console.log(error);
        // Si algo falla, no dejar datos a medias
        if (nuevoUsuario) await Usuario.deleteOne({ _id: nuevoUsuario._id }).catch(console.log);
        if (avatarID) await cloudinary.uploader.destroy(avatarID).catch(console.log);
        res.status(500).json({ msg: "No se pudo registrar el usuario." });

    } finally {
        // Borrar el archivo temporal
        if (foto) await unlink(foto.tempFilePath).catch(() => {});
    }
};

export { registrarUsuario };