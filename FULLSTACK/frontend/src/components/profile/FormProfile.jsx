import { useState, useEffect } from "react"
import storeProfile from "../../context/storeProfile"

const FormularioPerfil = () => {

    const { user, profile, updateProfile } = storeProfile()

    const [form, setForm] = useState({
        nombre: "",
        apellido: "",
        celular: "",
        fecha_nacimiento: ""
    })

    const [mensaje, setMensaje] = useState("")
    const [exito, setExito] = useState(false)
    const [cargando, setCargando] = useState(false)

    // Obtener datos del perfil
    useEffect(() => {
        profile()
    }, [profile])

    // Cargar los datos actuales en el formulario
    useEffect(() => {
        if (user) {
            setForm({
                nombre: user.nombre || "",
                apellido: user.apellido || "",
                celular: user.celular || "",
                fecha_nacimiento:
                    user.fecha_nacimiento?.slice(0, 10) || ""
            })
        }
    }, [user])

    // Capturar los cambios
  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((prev) => ({
        ...prev,
        [name]: value
    }))
}


   // Guardar los cambios del perfil
const handleSubmit = async (e) => {
    e.preventDefault()

    setCargando(true)
    setMensaje("")

    try {
        console.log("Enviando actualización del perfil")

        const resultado = await updateProfile(form)

        console.log("Resultado:", resultado)

        setExito(resultado.success)
        setMensaje(resultado.msg)

    } catch (error) {
        console.error(error)
        setExito(false)
        setMensaje("Error al guardar los cambios del perfil")

    } finally {
        setCargando(false)
    }
}

    const estiloInput = `
        block w-full rounded-lg border border-gray-300
        py-2 px-3 text-gray-700 mb-5
        focus:outline-none focus:border-[#1F4E5F]
    `

    return (

        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">

            <h2 className="font-bold text-2xl mb-2 text-[#1F4E5F]">
                Actualizar perfil
            </h2>

            <p className="text-sm text-gray-500 mb-6">
                Modifica tu información personal.
            </p>

            {mensaje && (
                <div className={`p-3 mb-4 rounded-lg ${
                    exito
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                }`}>
                    {mensaje}
                </div>
            )}

            <form
    onSubmit={handleSubmit}
    onInvalid={(e) => {
        console.log("Campo inválido:", e.target.name)
        console.log(e.target.validationMessage)
    }}>

                {/* Nombre */}
                <label className="mb-2 block text-sm font-semibold">
                    Nombre
                </label>

                <input
                    type="text"
                    name="nombre"
                    value={form.nombre}
                    onChange={handleChange}
                    className={estiloInput}
                    required
                />

                {/* Apellido */}
                <label className="mb-2 block text-sm font-semibold">
                    Apellido
                </label>

                <input
                    type="text"
                    name="apellido"
                    value={form.apellido}
                    onChange={handleChange}
                    className={estiloInput}
                    required
                />

                {/* Celular */}
                <label className="mb-2 block text-sm font-semibold">
                    Celular
                </label>

                <input
                    type="tel"
                    name="celular"
                    value={form.celular}
                    onChange={handleChange}
                    maxLength={10}
                    pattern="[0-9]{10}"
                    className={estiloInput}
                    required
                />

                {/* Fecha de nacimiento */}
                <label className="mb-2 block text-sm font-semibold">
                    Fecha de nacimiento
                </label>

                <input
                    type="date"
                    name="fecha_nacimiento"
                    value={form.fecha_nacimiento}
                    onChange={handleChange}
                    className={estiloInput}
                    required
                />

                {/* Edad */}
                <label className="mb-2 block text-sm font-semibold">
                    Edad
                </label>

                <input
                    type="text"
                    value={user?.edad ?? ""}
                    readOnly
                    className={`${estiloInput} bg-gray-100`}
                />

                {/* Cédula */}
                <label className="mb-2 block text-sm font-semibold">
                    Cédula
                </label>

                <input
                    type="text"
                    value={user?.cedula || ""}
                    readOnly
                    className={`${estiloInput} bg-gray-100`}
                />

                {/* Correo electrónico */}
                <label className="mb-2 block text-sm font-semibold">
                    Correo electrónico
                </label>

                <input
                    type="email"
                    value={user?.email || ""}
                    readOnly
                    className={`${estiloInput} bg-gray-100`}
                />

                <button
                    type="submit"
                    disabled={cargando || !user}
                    className="w-full bg-[#1F4E5F] text-white
                    font-bold py-3 rounded-lg
                    hover:bg-[#183D4A] transition-all
                    disabled:opacity-50"
                >
                    {cargando
                        ? "Guardando cambios..."
                        : "Guardar cambios"}
                </button>

            </form>

        </div>
    )
}

export default FormularioPerfil