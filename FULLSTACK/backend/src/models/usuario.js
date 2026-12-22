import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const { Schema, model } = mongoose;
const texto = { type: String, required: true, trim: true };

const UsuarioSchema = new Schema({
    nombre: texto,
    apellido: texto,
    cedula: { ...texto, unique: true },
    celular: texto,
    email: { ...texto, unique: true, lowercase: true },
    contraseña: { type: String, required: true },
    fecha_nacimiento: { type: Date, required: true },
    edad: { type: Number, required: true },
    avatar: { type: String, default: null },
    avatarID: { type: String, default: null },
    nivel_señas: { type: String, enum: ["básico", "intermedio", "avanzado"], default: "básico" },
    mano_dominante: { type: String, enum: ["derecha", "izquierda"], default: "derecha" },
    observacion: { type: String, trim: true, default: "" },
    confirmEmail: { type: Boolean, default: true },
    rol: { type: String, default: "estudiante" },
    creadoPor: { type: Schema.Types.ObjectId, ref: "Pacientes" }
}, { timestamps: true });

UsuarioSchema.methods.encryptPassword = async function (password) {
    return bcrypt.hash(password, await bcrypt.genSalt(10));
};

UsuarioSchema.methods.matchPassword = function (password) {
    return bcrypt.compare(password, this.contraseña);
};

export default model("Usuario", UsuarioSchema);