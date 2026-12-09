import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { randomBytes, createHash } from "node:crypto";

const { Schema, model } = mongoose;

const PacientesSchema = new Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    apellido: {
        type: String,
        required: true,
        trim: true
    },
    fecha_nacimiento: {
        type: Date,
        default: Date.now
    },
    edad: {
        type: Number,
        required: true
    },
    cedula: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    celular: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true
    },
    contraseña: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        default: true
    },
    token: {
        type: String,
        default: null
    },

    // Recuperacion de contraseña
    resetPasswordToken: {
        type: String,
        default: null
    },
    resetPasswordExpires: {
        type: Date,
        default: null
    },
    confirmEmail: {
        type: Boolean,
        default: false
    },
    rol: {
        type: String,
        default: "usuario"
    }
}, {
    timestamps: true
});

// Metodo para cifrar la contraseña
PacientesSchema.methods.encryptPassword = async function (passwordUser) {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(passwordUser, salt);
};

// Metodo para comprobar la contraseña (login)
PacientesSchema.methods.matchPassword = async function (passwordUser) {
    return await bcrypt.compare(passwordUser, this.contraseña);
};

// Metodo para generar token para el correo (no JWT)
PacientesSchema.methods.createToken = function () {
    const tokenGenerado = randomBytes(2).toString("hex").toUpperCase();
    this.token = tokenGenerado;
    return tokenGenerado;
};

// Metodo para recuperar contraseña
PacientesSchema.methods.createResetPasswordToken = function () {
    const token = randomBytes(32).toString("hex");

    this.resetPasswordToken = createHash("sha256")
        .update(token)
        .digest("hex");

    this.resetPasswordExpires = new Date(
        Date.now() + 15 * 60 * 1000
    );

    return token;
};

export default model("Pacientes", PacientesSchema);