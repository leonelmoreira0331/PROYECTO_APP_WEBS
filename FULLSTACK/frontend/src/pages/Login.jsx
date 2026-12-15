import { useState } from "react"
import { MdVisibility, MdVisibilityOff } from "react-icons/md"
import { Link, useNavigate } from "react-router"
import { useForm } from "react-hook-form"
import { ToastContainer } from "react-toastify"
import { useFetch } from "../Hooks/UseFetch.js"
import storeAuth from "../context/storeAuth.jsx"
import { API_BASE_URL } from "../config/api.js"

const Login = () => {
    const [showPassword, setShowPassword] = useState(false)

    const navigate = useNavigate()
    const { setToken, setRol } = storeAuth()
    const { register, handleSubmit, formState: { errors } } = useForm()
    const { fetchDataBackend, loading } = useFetch()

    const loginUser = async (dataForm) => {
        const url = `${API_BASE_URL}/login`
        const response = await fetchDataBackend(url, dataForm, "POST")
        if (response) {
            setToken(response.token)
            setRol(response.rol)
            navigate("/dashboard")
        }
    }

    return (
        <div className="flex flex-col sm:flex-row min-h-screen">

            <ToastContainer />

            {/* Diseño lateral SEÑAS */}
            <div className="hidden sm:flex sm:w-1/2 min-h-screen bg-gradient-to-br from-indigo-500 to-purple-800 justify-center items-center p-10">
                <div className="text-center text-white">
                    <div className="text-7xl mb-6">
                        🤟
                    </div>
                    <h2 className="text-4xl font-bold mb-4">
                        SEÑAS
                    </h2>
                    <p className="text-xl">
                        Aprendemos juntos, sin barreras.
                    </p>
                </div>
            </div>

            {/* Formulario */}
            <div className="w-full sm:w-1/2 min-h-screen flex justify-center items-center bg-white px-6">
                <div className="w-full md:w-4/5">

                    <h1 className="text-3xl font-semibold text-center text-gray-600">Bienvenido(a)</h1>
                    <p className="text-gray-400 text-center my-4">Por favor ingresa tus datos</p>

                    <form onSubmit={handleSubmit(loginUser)}>

                        {/* Campo Correo */}
                        <div className="mb-3">
                            <label className="block text-sm font-semibold mb-1">Correo electrónico</label>
                            <input
                                type="email"
                                placeholder="Ingresa tu correo"
                                className="w-full rounded-md border border-gray-300 focus:ring-1 px-3 py-2 text-gray-600"
                                {...register("email", { required: "El email es obligatorio" })}
                            />
                            {errors.email && <p className="text-red-800 text-xs mt-1">{errors.email.message}</p>}
                        </div>

                        {/* Campo Contraseña */}
                        <div className="mb-3">
                            <label className="block text-sm font-semibold mb-1">Contraseña</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="************"
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 pr-10 text-gray-600"
                                    {...register("contraseña", { required: "La contraseña es obligatoria" })}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                                    aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                                >
                                    {showPassword ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}
                                </button>
                            </div>
                            {errors.contraseña && <p className="text-red-800 text-xs mt-1">{errors.contraseña.message}</p>}
                        </div>

                        {/* Botón login */}
                        <button
                            className="block w-full py-2 text-center bg-indigo-700 text-white rounded-xl hover:bg-indigo-900 duration-300 mt-4"
                            disabled={loading}
                        >
                            {loading ? "Iniciando..." : "Iniciar sesión"}
                        </button>

                    </form>

                    {/* Separador */}
                    <div className="mt-6 flex items-center text-gray-400">
                        <hr className="flex-1" />
                        <span className="px-2 text-sm">O</span>
                        <hr className="flex-1" />
                    </div>

                    {/* Botón Google */}
                    <button type="button" className="w-full mt-5 flex items-center justify-center border py-2 rounded-xl text-sm hover:bg-black hover:text-white duration-200">
                        <img className="w-5 mr-2" src="https://cdn-icons-png.flaticon.com/512/281/281764.png" alt="Google" />
                        Sign in with Google
                    </button>

                    {/* Enlace para olvidaste tu contraseña */}
                    <div className="mt-5 text-xs border-b-2 py-4 text-left">
                        <Link to="/forgot" className="underline text-gray-400 hover:text-gray-900">
                            ¿Olvidaste tu contraseña?
                        </Link>
                    </div>

                    {/* Enlaces para volver o registrarse */}
                    <div className="mt-3 flex justify-between items-center text-sm">
                        <Link to="/" className="underline text-gray-400 hover:text-gray-900">Regresar</Link>
                        <Link to="/register" className="py-2 px-5 bg-indigo-700 text-white rounded-xl hover:bg-indigo-900 duration-200">Registrarse</Link>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Login