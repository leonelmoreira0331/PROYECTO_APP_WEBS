import mongoose from 'mongoose';

async function connection() {
    try {
        const {connection} = await mongoose.connect('mongodb://localhost:27017/Pacientes');
        console.log(`Base de datos conectada exitosamente....`);
    } catch (error) {
        console.log(error);
    }
}

const pacienteSchema = new mongoose.Schema({
    nombre:{
        type: String,
        required: true,
        trim: true
    },

    apellido:{
        type:String,
        required: true,
        trim: true
    },

    fecha_nacimiento:{
        type: Date,
        default: Date.now
    },

    edad:{
        type: Number,
        required: true
    },

    cedula:{
        type: String,
        required: true,
        trim: true
    },

    celular:{
        type: String,
        required: true,
        trim: true
    },

    email:{
        type: String,
        required: true,
        trim: true
    },
    
    contraseña:{
        type: String,
        required: true,
        trim: true
    }
})

const Pacientes = mongoose.model('pacientes', pacienteSchema)

export {
    connection,
    Pacientes
};