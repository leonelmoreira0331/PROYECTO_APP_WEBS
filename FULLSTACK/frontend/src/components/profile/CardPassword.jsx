import { useState } from "react"
import storeProfile from "../../context/storeProfile"

const CardPassword = () => {

    const { changePassword } = storeProfile()

    const [form, setForm] = useState({
        contraseñaActual: "",
        nuevaContraseña: "",
        confirmarContraseña: ""
    })

    const [mensaje, setMensaje] = useState("")
    const [exito, setExito] = useState(false)
    const [cargando, setCargando] = useState(false)

    // Capturar los datos ingresados
    const handleChange = (e) => {
        const { name, value } = e.target

        setForm(prev => ({
            ...prev,
            [name]: value
        }))
    }

    // Actualizar contraseña
    const handleSubmit = async (e) => {
        e.preventDefault()
        setMensaje("")

        if (form.nuevaContraseña.length < 9) {
            setExito(false)
            setMensaje("La contraseña debe tener al menos 9 caracteres.")
            return
        }

        if (form.nuevaContraseña !== form.confirmarContraseña) {
            setExito(false)
            setMensaje("Las contraseñas no coinciden.")
            return
        }

        setCargando(true)

        try {
            const resultado = await changePassword(form)

            setExito(resultado.success)
            setMensaje(resultado.msg)

            if (resultado.success) {
                setForm({
                    contraseñaActual: "",
                    nuevaContraseña: "",
                    confirmarContraseña: ""
                })
            }

        } catch (error) {
            setExito(false)
            setMensaje("No se pudo cambiar la contraseña.")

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
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm mt-6">

            <h2 className="font-bold text-2xl mb-2 text-[#1F4E5F]">
                Cambiar contraseña
            </h2>

            <p className="text-sm text-gray-500 mb-6">
                Actualiza tu contraseña para proteger tu cuenta.
            </p>

            {/* Mensajes de éxito o error */}
            {mensaje && (
                <div
                    role="status"
                    className={`p-3 mb-4 rounded-lg ${
                        exito
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                    }`}
                >
                    {mensaje}
                </div>
            )}

            <form onSubmit={handleSubmit}>

                {/* Contraseña actual */}
                <label htmlFor="passwordActual"
                    className="mb-2 block text-sm font-semibold">
                    Contraseña actual
                </label>

                <input
                    id="passwordActual"
                    type="password"
                    name="contraseñaActual"
                    value={form.contraseñaActual}
                    onChange={handleChange}
                    autoComplete="current-password"
                    placeholder="Ingresa tu contraseña actual"
                    className={estiloInput}
                    required
                />

                {/* Nueva contraseña */}
                <label htmlFor="passwordNueva"
                    className="mb-2 block text-sm font-semibold">
                    Nueva contraseña
                </label>

                <input
                    id="passwordNueva"
                    type="password"
                    name="nuevaContraseña"
                    value={form.nuevaContraseña}
                    onChange={handleChange}
                    autoComplete="new-password"
                    placeholder="Ingresa tu nueva contraseña"
                    className={estiloInput}
                    required
                />

                {/* Confirmar contraseña */}
                <label htmlFor="passwordConfirmar"
                    className="mb-2 block text-sm font-semibold">
                    Confirmar contraseña
                </label>

                <input
                    id="passwordConfirmar"
                    type="password"
                    name="confirmarContraseña"
                    value={form.confirmarContraseña}
                    onChange={handleChange}
                    autoComplete="new-password"
                    placeholder="Confirma tu nueva contraseña"
                    className={estiloInput}
                    required
                />

                {/* Botón de actualización */}
                <button
                    type="submit"
                    disabled={cargando}
                    className="w-full bg-[#1F4E5F] text-white
                    font-bold py-3 rounded-lg
                    hover:bg-[#183D4A] transition-all
                    disabled:opacity-50"
                >
                    {cargando
                        ? "Actualizando..."
                        : "Cambiar contraseña"}
                </button>

            </form>
        </div>
    )
}

export default CardPassword