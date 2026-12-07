import Pacientes from "../models/señales.js";
import { sendMailToRegister } from "../helpers/sendMails.js"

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

export {
    registro,
    confirmarMail
};
