import logoDog from '../assets/dog-hand.webp'
import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import { useForm } from 'react-hook-form'
import { ToastContainer } from 'react-toastify'
import { useFetch } from '../Hooks/UseFetch.js'

const Reset = () => {
    const { token } = useParams()
    const navigate = useNavigate()
    const [tokenback, setTokenBack] = useState(false)

    const { register, handleSubmit, watch, formState: { errors } } = useForm()
    const { fetchDataBackend, loading } = useFetch()

    // 1. Validar el token de la URL al cargar la vista
    useEffect(() => {
        const verifyToken = async () => {
            const url = `${import.meta.env.VITE_BACKEND_URL}/reset-password/${token}`
            const response = await fetchDataBackend(url, null, "GET")
            if (response) {
                setTokenBack(true)
            }
        }
        verifyToken()
    }, [token])

    // 2. Enviar la nueva contraseña
    const changePassword = async (dataForm) => {
        const url = `${import.meta.env.VITE_BACKEND_URL}/reset-password/${token}`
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
        <div className="flex flex-col items-center justify-center min-h-screen py-6">
            <ToastContainer />

            <h1 className="text-3xl font-semibold mb-2 text-center text-gray-500">
                Bienvenido nuevamente
            </h1>
            <small className="text-gray-400 block my-4 text-sm">
                Por favor, ingrese los siguientes datos
            </small>
            <img
                className="object-cover h-80 w-80 rounded-full border-4 border-solid border-slate-600 mb-4"
                src={logoDog}
                alt="image description"
            />

            {tokenback ? (
                <form onSubmit={handleSubmit(changePassword)} className="w-80">
                    <div className="mb-1">
                        {/* Campo nueva contraseña */}
                        <label className="mb-2 block text-sm font-semibold">Nueva contraseña</label>
                        <input
                            type="password"
                            placeholder="Ingresa tu nueva contraseña"
                            className="block w-full rounded-md border border-gray-300 py-1 px-1.5 text-gray-500 mb-1"
                            {...register("contraseña", {
                                required: "La nueva contraseña es obligatoria",
                                minLength: { value: 9, message: "Debe tener mínimo 9 caracteres" }
                            })}
                        />
                        {errors.contraseña && (
                            <p className="text-red-800 text-xs mb-2">{errors.contraseña.message}</p>
                        )}

                        {/* Campo repetir contraseña */}
                        <label className="mb-2 block text-sm font-semibold">Confirmar contraseña</label>
                        <input
                            type="password"
                            placeholder="Repite tu contraseña"
                            className="block w-full rounded-md border border-gray-300 py-1 px-1.5 text-gray-500 mb-1"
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
                            className="bg-gray-600 text-slate-300 border py-2 w-full rounded-xl mt-5 hover:scale-105 duration-300 hover:bg-gray-900 hover:text-white"
                        >
                            {loading ? "Guardando..." : "Enviar"}
                        </button>
                    </div>
                </form>
            ) : (
                <div className="text-center mt-2">
                    <p className="text-gray-500 text-sm mb-3">Validando enlace o token inválido...</p>
                    <Link to="/login" className="underline text-gray-600 hover:text-gray-900 text-sm">
                        Volver al inicio de sesión
                    </Link>
                </div>
            )}
        </div>
    )
}

export default Reset