import express from 'express'
import {connection, Pacientes } from './database.js';

const app = express();
const port = 3000
connection();

app.use(express.json());

app.get('/',(req,res)=>{
    res.status(200).json({
        msg:"Bienvenido :)......"
    })
})

app.post ('/register', async(req,res)=>{
    try{
        const {nombre, apellido, edad, cedula, celular, email, contraseña, fecha_nacimiento} = req.body

        if(!req.body){
            return res.status(400).json({msg: "No se pemiten campos vacios."})
        }

        const existente = await Pacientes.findOne({email})
        if (existente){
            return res.status(401).json({msg: "El correo ya esta registrado"})
        }

        if(contraseña.lenght <= 8){
            return res.status(402).json({msg: "La contraseña debe tener minimo 9 caracteres."})
        }

        if (!/^\d{10}$/.test(celular&&cedula)){
            return res.status(400).json({msg: "La cedula o celular deben tener 10 digitos."})
        }


        const newPaciente = new Pacientes({
            nombre, apellido, edad, cedula, celular, email, contraseña, fecha_nacimiento: fecha_nacimiento || new Date()
        })

        await newPaciente.save()

        res.status(201).json({
            msg: "Paciente registrado exitosamente......"
        })

    }catch (error) {
        console.log(error);
    }
})

app.listen(port,()=>{
    console.log("Servidor en el puerto", port)
})

