import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import { useForm } from 'react-hook-form'
import { ToastContainer } from 'react-toastify'
import { MdLockReset } from 'react-icons/md'
import { useFetch } from '../Hooks/UseFetch.js'
import { API_BASE_URL } from '../config/api.js'

const Reset = () => {
    const { token } = useParams()
    const navigate = useNavigate()
    const [tokenback, setTokenBack] = useState(false)

    const { register, handleSubmit, watch, formState: { errors } } = useForm()
    const { fetchDataBackend, loading } = useFetch()

    // 1. Validar el token de la URL al cargar la vista
    useEffect(() => {
        const verifyToken = async () => {
            const url = `${API_BASE_URL}/reset-password/${token}`
            const response = await fetchDataBackend(url, null, "GET")
            if (response) {
                setTokenBack(true)
            }
        }
        verifyToken()
    }, [token])

    // 2. Enviar la nueva contraseña
    const changePassword = async (dataForm) => {
        const url = `${API_BASE_URL}/reset-password/${token}`
        const response = await fetchDataBackend(
            url,
            {
                contraseña: dataForm.contraseña,
                confirmarContraseña: dataForm.confirmarContraseña
            },
            "POST"
        )
        if (response) {
            setTimeout(() => navigate("/login"), 2000)
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-6 bg-white">
            <ToastContainer />

            <div className="bg-indigo-100 text-indigo-800 p-5 rounded-full mb-4">
                <MdLockReset className="text-6xl" />
            </div>

            <h1 className="text-3xl font-semibold mb-2 text-center text-gray-700">
                Restablecer contraseña
            </h1>
            <small className="text-gray-400 block mb-6 text-sm text-center">
                Ingresa y confirma tu nueva contraseña para continuar
            </small>

            {tokenback ? (
                <form onSubmit={handleSubmit(changePassword)} className="w-80">
                    <div className="mb-1">
                        {/* Campo nueva contraseña */}
                        <label className="mb-2 block text-sm font-semibold text-gray-700">Nueva contraseña</label>
                        <input
                            type="password"
                            placeholder="Ingresa tu nueva contraseña"
                            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-gray-700 mb-1"
                            {...register("contraseña", {
                                required: "La nueva contraseña es obligatoria",
                                minLength: { value: 9, message: "Debe tener mínimo 9 caracteres" }
                            })}
                        />
                        {errors.contraseña && (
                            <p className="text-red-800 text-xs mb-2">{errors.contraseña.message}</p>
                        )}

                        {/* Campo repetir contraseña */}
                        <label className="mb-2 mt-3 block text-sm font-semibold text-gray-700">Confirmar contraseña</label>
                        <input
                            type="password"
                            placeholder="Repite tu contraseña"
                            className="block w-full rounded-md border border-gray-300 py-2 px-3 text-gray-700 mb-1"
                            {...register("confirmarContraseña", {
                                required: "Debes confirmar tu contraseña",
                                validate: (val) =>
                                    val === watch("contraseña") || "Las contraseñas no coinciden"
                            })}
                        />
                        {errors.confirmarContraseña && (
                            <p className="text-red-800 text-xs mb-2">{errors.confirmarContraseña.message}</p>
                        )}
                    </div>

                    <div className="mb-3">
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-indigo-700 text-white py-2 w-full rounded-xl mt-5 hover:bg-indigo-900 duration-300"
                        >
                            {loading ? "Guardando..." : "Guardar contraseña"}
                        </button>
                    </div>
                </form>
            ) : (
                <div className="text-center mt-2">
                    <p className="text-gray-500 text-sm mb-3">Validando enlace o token inválido...</p>
                    <Link to="/login" className="underline text-indigo-700 hover:text-indigo-900 text-sm">
                        Volver al inicio de sesión
                    </Link>
                </div>
            )}
        </div>
    )
}

export default Reset