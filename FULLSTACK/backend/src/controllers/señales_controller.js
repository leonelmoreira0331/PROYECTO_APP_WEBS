import Pacientes from "../models/señales.js";

const registro = async (req, res) => {
    try {
        const { nombre, apellido, edad, cedula, celular, email, contraseña, fecha_nacimiento } = req.body;

        // Campos obligatorios (vacios o sin enviar)
        if (!nombre || !apellido || !edad || !cedula || !celular || !email || !contraseña) {
            return res.status(400).json({ msg: "Lo sentimos, debes llenar todos los datos" });
        }

        // Contraseña minimo 9 caracteres
        if (contraseña.length < 9) {
            return res.status(400).json({ msg: "La contraseña debe tener minimo 9 caracteres." });
        }

        // Cedula y celular de 10 digitos (cada uno por separado)
        if (!/^\d{10}$/.test(cedula) || !/^\d{10}$/.test(celular)) {
            return res.status(400).json({ msg: "La cedula y el celular deben tener 10 digitos." });
        }

        // Email repetido
        const verificarEmailBDD = await Pacientes.findOne({ email: email.toLowerCase() });
        if (verificarEmailBDD) {
            return res.status(409).json({ msg: "Lo sentimos, el email ya se encuentra registrado" });
        }

        // Cedula repetida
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

        // Cifrar contraseña y GUARDAR en la base de datos
        nuevoPaciente.contraseña = await nuevoPaciente.encryptPassword(contraseña);
        await nuevoPaciente.save();

        res.status(201).json({ msg: "Registro exitoso" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Error en el servidor" });
    }
};

export {
    registro
};
